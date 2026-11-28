import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Field } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { useAction } from "@/lib/mutations";
import type { NutHost } from "@/lib/types";

/** Rename a NUT host. Everything else on the host comes from its agent. */
export function NutHostEditDialog({ host, onClose }: { host: NutHost | null; onClose: () => void }) {
  const [name, setName] = useState("");
  useEffect(() => {
    if (host) setName(host.name);
  }, [host]);

  const save = useAction((h: NutHost) => api.patch(`/nut-hosts/${h.id}`, { name: name.trim() }), {
    invalidate: [["nut-hosts"]],
    success: "NUT host saved",
  });
  const trimmed = name.trim();
  const changed = !!host && trimmed !== host.name;

  return (
    <Dialog open={!!host} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit {host?.name}</DialogTitle>
        </DialogHeader>
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (host) save.mutateAsync(host).then(onClose, () => {});
          }}
        >
          <Field label="Name" htmlFor="nut-host-name">
            <Input id="nut-host-name" value={name} maxLength={100} onChange={(e) => setName(e.target.value)} />
          </Field>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!trimmed || !changed || save.isPending}>
              {save.isPending && <Loader2 className="animate-spin" />}
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
