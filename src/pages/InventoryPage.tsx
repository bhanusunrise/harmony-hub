import { PageHeader } from "@/components/PageHeader";
import { DataTable, Column } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { AddInventoryDialog } from "@/components/AddInventoryDialog";
import { EditDeleteActions } from "@/components/EditDeleteActions";
import { useInventory } from "@/hooks/inventory/useInventory";
import { useReduceInventory } from "@/hooks/inventory/useReduceInventory";
import { useToast } from "@/hooks/use-toast";

export default function InventoryPage() {
  const { data, error, refetch } = useInventory();
  const { reduceInventory } = useReduceInventory();
  const { toast } = useToast();

  // 🔥 TEMP: You will replace this with real joins later
  const mappedData = data.map((i) => ({
  ...i,
  name: i.items?.name ?? `Item #${i.item_id}`,
  location: i.locations?.name ?? `Location #${i.location_id}`,
  status:
    i.quantity === 0
      ? "out-of-stock"
      : i.quantity <= 10
      ? "low-stock"
      : "in-stock",
}));

  const handleDelete = async (item: any) => {
    await reduceInventory({
      item_id: item.item_id,
      location_id: item.location_id,
      quantity: item.quantity,
    });

    toast({
      title: "Inventory Cleared",
      description: `${item.name} stock reduced to 0`,
    });

    refetch();
  };

  const columns: Column<any>[] = [
    {
      key: "name",
      header: "Item",
      render: (i) => (
        <span className="font-medium text-foreground">{i.name}</span>
      ),
    },
    {
      key: "quantity",
      header: "Qty",
      className: "text-right",
      render: (i) => (
        <span className="tabular-nums">
          {i.quantity.toLocaleString()}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
    },
    {
      key: "status",
      header: "Status",
      render: (i) => <StatusBadge status={i.status} />,
    },
    {
      key: "actions",
      header: "",
      render: (i) => (
        <EditDeleteActions
          itemLabel="inventory item"
          onEdit={() =>
            toast({
              title: "Edit",
              description: "Coming soon",
            })
          }
          onDelete={() => handleDelete(i)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      <PageHeader
        title="Inventory"
        description="Track stock per location"
        actions={<AddInventoryDialog onSuccess={refetch} />}
      />

      <DataTable data={mappedData} columns={columns} />

      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}
    </div>
  );
}