import { useAuth } from "@/hooks/useAuth";
import { useInventory } from "@/context/InventoryContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_CONVERSIONS } from "@/lib/demo";

export function DemoExamples({ ordersOnly = false }: { ordersOnly?: boolean }) {
  const { demo } = useAuth();
  const { movements } = useInventory();
  if (!demo) return null;
  const groups = new Map<string, typeof movements>();
  for (const m of movements) {
    const order = m.reason === "Purchase" && m.note?.match(/PO-\d+/)?.[0];
    if (!order) continue;
    groups.set(order, [...(groups.get(order) ?? []), m]);
  }
  return <div className={`mt-6 grid gap-6 ${ordersOnly ? "" : "lg:grid-cols-2"}`}>
    <Card><CardHeader><CardTitle className="text-base">Sample purchase order history</CardTitle></CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="text-xs text-muted-foreground">Fictional received orders. New demo receipts appear here too.</p>
        {[...groups].map(([order, entries]) => <div key={order} className="rounded-lg border p-3">
          <div className="flex justify-between gap-2"><span className="font-medium">{order}</span><span className="text-xs text-muted-foreground">Received · {new Date(entries[0]!.date).toLocaleDateString()}</span></div>
          <ul className="mt-2 space-y-1">{entries.map((m) => <li key={m.id}>{m.itemName} · +{m.change} units</li>)}</ul>
        </div>)}
        {!groups.size && <p className="text-muted-foreground">No received orders in this demo yet.</p>}
      </CardContent></Card>
    {!ordersOnly && <Card><CardHeader><CardTitle className="text-base">Sample multi-currency conversions</CardTitle></CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="text-xs text-muted-foreground">Illustrative rates, not live quotes. Sample prices start in KES. Use “Paid in another currency?” when editing an item for a live conversion.</p>
        {DEMO_CONVERSIONS.map((fx) => <div key={fx.sku} className="rounded-lg border p-3">
          <p className="font-medium">{fx.name}</p>
          <p className="mt-1">{fx.from} {fx.amount.toFixed(2)} → KES {(Math.round(fx.amount * fx.rate * 100) / 100).toFixed(2)}</p>
          <p className="mt-1 text-xs text-muted-foreground">Sample rate: 1 {fx.from} = KES {fx.rate}</p>
        </div>)}
      </CardContent></Card>}
  </div>;
}