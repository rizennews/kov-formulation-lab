"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { shopProducts } from "@/data/site";
import { slugify } from "@/lib/shop";
import { store } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";

export default function ComparePage() {
  const { addItem } = useCart();
  const [slugs, setSlugs] = useState<string[]>([]);
  useEffect(() => { setSlugs(store.getCompare()); }, []);
  const items = shopProducts.filter((p) => slugs.includes(slugify(p.name)));

  function remove(slug: string) {
    const next = slugs.filter((s) => s !== slug);
    setSlugs(next); store.setCompare(next);
  }

  return (
    <section className="bg-background"><div className="page py-16 md:py-24">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Compare</p>
      <h1 className="mt-3 font-display text-4xl">Compare products</h1>
      {items.length === 0 ? (
        <div className="mt-10 border border-mist p-10 text-center"><p className="font-display text-2xl">No products to compare</p><p className="mt-2 text-sm text-muted-foreground">Add products from a product detail page.</p><Button asChild className="mt-6"><Link href="/shop">Shop products</Link></Button></div>
      ) : (
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-sm">
            <thead><tr className="border-b border-mist">{items.map((p) => <th key={p.name} className="p-4 text-left align-top"><div className="relative h-40 w-full bg-card"><Image src={p.image} alt={p.name} fill sizes="200px" className="object-contain p-4" /></div><p className="mt-3 font-display text-xl">{p.name}</p></th>)}</tr></thead>
            <tbody>
              <tr className="border-b border-mist"><td className="p-4 font-medium">Price</td>{items.map((p)=><td key={p.name+"p"} className="p-4">{p.price}</td>)}</tr>
              <tr className="border-b border-mist"><td className="p-4 font-medium">Size</td>{items.map((p)=><td key={p.name+"s"} className="p-4">{p.size}</td>)}</tr>
              <tr className="border-b border-mist"><td className="p-4 font-medium">Category</td>{items.map((p)=><td key={p.name+"c"} className="p-4">{p.category}</td>)}</tr>
              <tr className="border-b border-mist"><td className="p-4 font-medium">Availability</td>{items.map((p)=><td key={p.name+"a"} className="p-4">{p.inStock===false?"Out of stock":"In stock"}</td>)}</tr>
              <tr className="border-b border-mist"><td className="p-4 font-medium">Description</td>{items.map((p)=><td key={p.name+"d"} className="p-4 text-muted-foreground">{p.descriptor}</td>)}</tr>
              <tr><td className="p-4"></td>{items.map((p)=>{ const slug=slugify(p.name); return <td key={p.name+"x"} className="p-4"><div className="flex flex-wrap gap-2">{p.inStock!==false && <Button size="sm" onClick={()=>addItem(p,1)}>Add to cart</Button>}<Button size="sm" variant="outline" onClick={()=>remove(slug)}>Remove</Button></div></td>; })}</tr>
            </tbody>
          </table>
        </div>
      )}
    </div></section>
  );
}
