"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

const Drawer = dynamic(() => import("./Drawer"), { ssr: false });

const Ctx = createContext(null);
export const useEnquiry = () => useContext(Ctx);
const KEY = "sj-enquiry";

export function EnquiryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [note, setNote] = useState(""), path = usePathname();
  const [open, setOpen] = useState(false), [used, setUsed] = useState(false); // the side panel with the list
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY)) || []); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items, ready]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(""), 3500); return () => clearTimeout(t); }, [note]);

  const api = {
    items, ready,
    has: (id) => items.some((i) => i.id === id),
    // Takes one item, or a pasted list of them with its own message
    add: (item, message) => {
      const more = [].concat(item);
      setItems((l) => [...l, ...more.filter((x, k) => !l.some((i) => i.id === x.id) && more.findIndex((y) => y.id === x.id) === k).map((x) => ({ qty: "", ...x }))]);
      setNote(message || `${item.name}${item.detail ? `, ${item.detail}` : ""} added`);
    },
    remove: (id) => setItems((l) => l.filter((i) => i.id !== id)),
    setQty: (id, qty) => setItems((l) => l.map((i) => (i.id === id ? { ...i, qty } : i))),
    clear: () => setItems([]),
    show: () => { setNote(""); setUsed(true); setOpen(true); },
  };
  return (
    <Ctx.Provider value={api}>
      {children}
      <div className={`toast${note ? " on" : ""}`} role="status">
        {note && <><span>{note}</span>{path !== "/contact" && <button type="button" onClick={api.show}>View enquiry</button>}</>}
      </div>
      {used && <Drawer list={items} open={open} shut={() => setOpen(false)} remove={api.remove} setQty={api.setQty} />}
    </Ctx.Provider>
  );
}

export function AddButton({ item, className = "btn small", label = "Add to enquiry" }) {
  const e = useEnquiry();
  const on = e.has(item.id), text = on ? "Added" : label;
  return (
    <button type="button" className={`${className}${on ? " added" : ""}`} aria-pressed={on}
      aria-label={`${text}: ${item.name}${item.detail ? `, ${item.detail}` : ""}`}
      onClick={() => (on ? e.remove(item.id) : e.add(item))}>
      {text}
    </button>
  );
}

// The round + on a product card
export function QuickAdd({ item }) {
  const e = useEnquiry(), on = e.has(item.id);
  return (
    <button type="button" className={`plus${on ? " on" : ""}`} aria-pressed={on} title={on ? "In your enquiry" : "Add to enquiry"} aria-label={`${on ? "Added" : "Add to enquiry"}: ${item.name}${item.detail ? `, ${item.detail}` : ""}`} onClick={() => (on ? e.remove(item.id) : e.add(item))}>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d={on ? "M4 10.5l4 4 8-9" : "M10 4v12M4 10h12"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}
