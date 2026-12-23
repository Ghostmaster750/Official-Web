"use client";
import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";

const Ctx = createContext(null);
export const useEnquiry = () => useContext(Ctx);
const KEY = "sj-enquiry";

export function EnquiryProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY)) || []); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items, ready]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(""), 3500); return () => clearTimeout(t); }, [note]);

  const api = {
    items, ready,
    has: (id) => items.some((i) => i.id === id),
    add: (item) => { setItems((l) => (l.some((i) => i.id === item.id) ? l : [...l, { qty: "", ...item }])); setNote(`${item.name}${item.detail ? `, ${item.detail}` : ""} added`); },
    remove: (id) => setItems((l) => l.filter((i) => i.id !== id)),
    setQty: (id, qty) => setItems((l) => l.map((i) => (i.id === id ? { ...i, qty } : i))),
    clear: () => setItems([]),
  };
  return (
    <Ctx.Provider value={api}>
      {children}
      <div className={`toast${note ? " on" : ""}`} role="status">
        {note && <><span>{note}</span><Link href="/contact" onClick={() => setNote("")}>View enquiry</Link></>}
      </div>
    </Ctx.Provider>
  );
}

export function AddButton({ item, className = "btn small", label = "Add to enquiry" }) {
  const e = useEnquiry();
  const on = e.has(item.id);
  return (
    <button type="button" className={`${className}${on ? " added" : ""}`} aria-pressed={on}
      aria-label={`${on ? "Remove" : "Add"} ${item.name}${item.detail ? ` ${item.detail}` : ""} ${on ? "from" : "to"} enquiry`}
      onClick={() => (on ? e.remove(item.id) : e.add(item))}>
      {on ? "Added" : label}
    </button>
  );
}
