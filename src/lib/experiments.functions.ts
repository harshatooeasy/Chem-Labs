import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { analyze, chemicals } from "./chemistry";

export const listExperiments = createServerFn({ method: "GET" })
  .inputValidator(z.object({ page: z.number().int().min(0).max(10000) }))
  .handler(async ({ data }) => {
    const { visitorHash } = await import("./visitor.server");
    const owner = await visitorHash(false);
    if (!owner) return [];
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("experiments")
      .select("id,reactants,reaction_id,status,created_at")
      .eq("owner_hash", owner)
      .order("created_at", { ascending: false })
      .order("id")
      .range(data.page * 20, data.page * 20 + 19);
    if (error) throw new Error("Your experiment history could not be loaded. Please try again.");
    return rows;
  });
export const saveExperiment = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      reactants: z
        .array(z.string())
        .min(2)
        .max(chemicals.length)
        .refine((ids) => ids.every((id) => chemicals.some((c) => c.id === id))),
    }),
  )
  .handler(async ({ data }) => {
    const { visitorHash } = await import("./visitor.server");
    const owner = await visitorHash(true);
    const a = analyze(data.reactants);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("experiments")
      .insert({
        owner_hash: owner!,
        reactants: data.reactants,
        reaction_id: a.reaction?.id ?? null,
        status: a.status,
      });
    if (error)
      throw new Error("The result is ready, but could not be saved to history. Please try again.");
    return { saved: true };
  });
export const deleteExperiment = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    const { visitorHash } = await import("./visitor.server");
    const owner = await visitorHash(false);
    if (!owner) throw new Error("No history session found.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("experiments")
      .delete()
      .eq("id", data.id)
      .eq("owner_hash", owner);
    if (error) throw new Error("Could not delete this experiment.");
    return { deleted: true };
  });
