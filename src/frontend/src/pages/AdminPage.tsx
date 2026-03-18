import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { ChefHat, Loader2, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { MenuItem } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddMenuItem,
  useAllMenuItems,
  useCategories,
  useDeleteMenuItem,
  useToggleAvailability,
  useUpdateMenuItem,
} from "../hooks/useQueries";

const STATIC_CATEGORIES = [
  "Biryani",
  "Indian Breads",
  "Rice & Chinese",
  "Vegan Options",
];

type FormData = {
  name: string;
  description: string;
  price: string;
  category: string;
  isHighlight: boolean;
  isVegan: boolean;
  isAvailable: boolean;
};

const defaultForm: FormData = {
  name: "",
  description: "",
  price: "",
  category: "Biryani",
  isHighlight: false,
  isVegan: false,
  isAvailable: true,
};

function LoginScreen({
  onLogin,
  isLoggingIn,
}: { onLogin: () => void; isLoggingIn: boolean }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "oklch(var(--brand-green-dark))" }}
    >
      <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl bg-white">
        <div
          className="p-8 text-center"
          style={{ backgroundColor: "oklch(var(--brand-green))" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: "oklch(var(--brand-gold))" }}
          >
            <ChefHat
              size={28}
              style={{ color: "oklch(var(--brand-green-dark))" }}
            />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            Admin Panel
          </h1>
          <p className="text-white/70 text-sm mt-1">Flavour's Of Bengal</p>
        </div>
        <div className="p-8">
          <p
            className="text-sm text-center mb-6"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            Sign in with Internet Identity to manage your menu.
          </p>
          <Button
            onClick={onLogin}
            disabled={isLoggingIn}
            className="w-full font-semibold"
            style={{
              backgroundColor: "oklch(var(--brand-maroon))",
              color: "#fff",
            }}
            data-ocid="admin.primary_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
          <div className="mt-4 text-center">
            <a
              href="/"
              className="text-xs hover:underline"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              ← Back to Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ItemFormDialog({
  open,
  onClose,
  onSubmit,
  initial,
  categories,
  isPending,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  initial: FormData;
  categories: string[];
  isPending: boolean;
}) {
  const [form, setForm] = useState<FormData>(initial);

  // Sync form when dialog opens with a new initial value
  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const set = (key: keyof FormData, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.category) {
      toast.error("Please fill all required fields.");
      return;
    }
    onSubmit(form);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg" data-ocid="admin.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {initial.name ? "Edit Menu Item" : "Add Menu Item"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="item-name">Name *</Label>
            <Input
              id="item-name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Chicken Biryani"
              required
              data-ocid="admin.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="item-desc">Description</Label>
            <Textarea
              id="item-desc"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Brief description of the dish"
              rows={2}
              data-ocid="admin.textarea"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label htmlFor="item-price">Price (₹) *</Label>
              <Input
                id="item-price"
                type="number"
                min="1"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                placeholder="180"
                required
                data-ocid="admin.input"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="item-cat">Category *</Label>
              <select
                id="item-cat"
                className="w-full h-10 px-3 text-sm border rounded-md bg-background"
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                data-ocid="admin.select"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Switch
                id="item-highlight"
                checked={form.isHighlight}
                onCheckedChange={(v) => set("isHighlight", v)}
                data-ocid="admin.switch"
              />
              <Label htmlFor="item-highlight">Chef's Pick</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="item-vegan"
                checked={form.isVegan}
                onCheckedChange={(v) => set("isVegan", v)}
                data-ocid="admin.switch"
              />
              <Label htmlFor="item-vegan">Vegan</Label>
            </div>
            {initial.name && (
              <div className="flex items-center gap-2">
                <Switch
                  id="item-avail"
                  checked={form.isAvailable}
                  onCheckedChange={(v) => set("isAvailable", v)}
                  data-ocid="admin.switch"
                />
                <Label htmlFor="item-avail">Available</Label>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="admin.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              style={{
                backgroundColor: "oklch(var(--brand-maroon))",
                color: "#fff",
              }}
              data-ocid="admin.submit_button"
            >
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {initial.name ? "Save Changes" : "Add Item"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function AdminPage() {
  const { login, clear, isLoggingIn, identity } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const { data: items = [], isLoading } = useAllMenuItems();
  const { data: backendCats = [] } = useCategories();
  const categories = backendCats.length > 0 ? backendCats : STATIC_CATEGORIES;

  const addMutation = useAddMenuItem();
  const updateMutation = useUpdateMenuItem();
  const deleteMutation = useDeleteMenuItem();
  const toggleMutation = useToggleAvailability();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<bigint | null>(null);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={login} isLoggingIn={isLoggingIn} />;
  }

  const openAdd = () => {
    setEditItem(null);
    setDialogOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setDialogOpen(true);
  };

  const handleSubmit = async (form: FormData) => {
    try {
      if (editItem) {
        await updateMutation.mutateAsync({
          id: editItem.id,
          name: form.name,
          description: form.description,
          price: BigInt(form.price),
          category: form.category,
          isHighlight: form.isHighlight,
          isVegan: form.isVegan,
          isAvailable: form.isAvailable,
        });
        toast.success("Item updated successfully!");
      } else {
        await addMutation.mutateAsync({
          name: form.name,
          description: form.description,
          price: BigInt(form.price),
          category: form.category,
          isHighlight: form.isHighlight,
          isVegan: form.isVegan,
        });
        toast.success("Item added successfully!");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Item deleted.");
      setDeleteConfirm(null);
    } catch {
      toast.error("Failed to delete item.");
    }
  };

  const handleToggle = async (id: bigint) => {
    try {
      await toggleMutation.mutateAsync(id);
    } catch {
      toast.error("Failed to update availability.");
    }
  };

  const formInitial: FormData = editItem
    ? {
        name: editItem.name,
        description: editItem.description,
        price: editItem.price.toString(),
        category: editItem.category,
        isHighlight: editItem.isHighlight,
        isVegan: editItem.isVegan,
        isAvailable: editItem.isAvailable,
      }
    : defaultForm;

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "oklch(0.97 0 0)" }}
    >
      <header
        className="sticky top-0 z-40 border-b shadow-xs"
        style={{
          backgroundColor: "oklch(var(--brand-green))",
          borderColor: "oklch(var(--brand-green-dark))",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="text-xs hover:underline"
              style={{ color: "oklch(var(--brand-gold) / 0.8)" }}
            >
              ← Website
            </a>
            <span style={{ color: "oklch(1 0 0 / 0.3)" }}>|</span>
            <span
              className="font-display font-bold"
              style={{ color: "oklch(var(--brand-gold))" }}
            >
              Admin Panel
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-xs hidden sm:block"
              style={{ color: "oklch(1 0 0 / 0.6)" }}
            >
              {identity?.getPrincipal().toString().slice(0, 12)}…
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={clear}
              className="text-white/70 hover:text-white hover:bg-white/10"
              data-ocid="admin.secondary_button"
            >
              <LogOut size={14} className="mr-1" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div
          className="flex items-center justify-between mb-6"
          data-ocid="admin.section"
        >
          <div>
            <h1
              className="font-display text-2xl font-bold"
              style={{ color: "oklch(var(--brand-maroon))" }}
            >
              Menu Management
            </h1>
            <p
              className="text-sm"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              {items.length} items across {categories.length} categories
            </p>
          </div>
          <Button
            onClick={openAdd}
            style={{
              backgroundColor: "oklch(var(--brand-maroon))",
              color: "#fff",
            }}
            data-ocid="admin.primary_button"
          >
            <Plus size={16} className="mr-2" />
            Add Item
          </Button>
        </div>

        <div
          className="rounded-xl border overflow-hidden bg-white shadow-xs"
          data-ocid="admin.table"
        >
          {isLoading ? (
            <div
              className="flex items-center justify-center py-20"
              data-ocid="admin.loading_state"
            >
              <Loader2
                className="animate-spin"
                style={{ color: "oklch(var(--brand-maroon))" }}
              />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16" data-ocid="admin.empty_state">
              <p style={{ color: "oklch(var(--muted-foreground))" }}>
                No menu items yet. Add your first item!
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Category
                  </TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="hidden sm:table-cell">Badges</TableHead>
                  <TableHead>Available</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item, i) => (
                  <TableRow
                    key={item.id.toString()}
                    data-ocid={`admin.row.${i + 1}`}
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p
                          className="text-xs mt-0.5 line-clamp-1"
                          style={{ color: "oklch(var(--muted-foreground))" }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell
                      className="hidden md:table-cell text-sm"
                      style={{ color: "oklch(var(--muted-foreground))" }}
                    >
                      {item.category}
                    </TableCell>
                    <TableCell className="font-semibold text-sm">
                      ₹{item.price.toString()}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex gap-1 flex-wrap">
                        {item.isHighlight && (
                          <Badge variant="secondary" className="text-xs">
                            ⭐ Pick
                          </Badge>
                        )}
                        {item.isVegan && (
                          <Badge variant="secondary" className="text-xs">
                            🌿 Vegan
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={item.isAvailable}
                        onCheckedChange={() => handleToggle(item.id)}
                        disabled={toggleMutation.isPending}
                        data-ocid={`admin.switch.${i + 1}`}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEdit(item)}
                          data-ocid={`admin.edit_button.${i + 1}`}
                        >
                          <Pencil size={14} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setDeleteConfirm(item.id)}
                          className="text-destructive hover:text-destructive"
                          data-ocid={`admin.delete_button.${i + 1}`}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </main>

      <ItemFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSubmit}
        initial={formInitial}
        categories={categories}
        isPending={addMutation.isPending || updateMutation.isPending}
      />

      <Dialog
        open={deleteConfirm !== null}
        onOpenChange={() => setDeleteConfirm(null)}
      >
        <DialogContent data-ocid="admin.dialog">
          <DialogHeader>
            <DialogTitle>Delete Menu Item</DialogTitle>
          </DialogHeader>
          <p
            className="text-sm"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            Are you sure you want to delete this item? This action cannot be
            undone.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              data-ocid="admin.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={deleteMutation.isPending}
              onClick={() =>
                deleteConfirm !== null && handleDelete(deleteConfirm)
              }
              data-ocid="admin.confirm_button"
            >
              {deleteMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
