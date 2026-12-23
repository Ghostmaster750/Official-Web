"use client";
import { useEffect } from "react";
import { useEnquiry } from "./Enquiry";
export default function ClearList() { const { ready, clear } = useEnquiry(); useEffect(() => { if (ready) clear(); }, [ready]); return null; }
