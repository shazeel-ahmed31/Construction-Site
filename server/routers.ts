import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { insertEstimate, subscribeNewsletter } from "./db";
import { publicProcedure, router } from "./_core/trpc";

const PROJECT_TYPES = [
  "New Home Construction",
  "Commercial Construction",
  "Home Remodeling",
  "Roofing",
  "Concrete Work",
  "Flooring",
  "Exterior Improvements",
  "Storm Damage Restoration",
  "Other",
] as const;

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  estimates: router({
    create: publicProcedure
      .input(
        z.object({
          fullName: z.string().trim().min(2, "Please enter your full name").max(160),
          email: z.string().trim().email("Please enter a valid email address").max(320),
          phone: z.string().trim().max(40).optional().or(z.literal("")),
          projectType: z.enum(PROJECT_TYPES),
          propertyType: z.enum(["Residential", "Commercial"]).optional().or(z.literal("")),
          location: z.string().trim().max(160).optional().or(z.literal("")),
          budget: z.string().trim().max(80).optional().or(z.literal("")),
          preferredStartDate: z.string().trim().max(40).optional().or(z.literal("")),
          description: z.string().trim().max(4000).optional().or(z.literal("")),
          attachmentName: z.string().trim().max(320).optional().or(z.literal("")),
        })
      )
      .mutation(async ({ input }) => {
        const clean = (v?: string) => (v && v.trim().length > 0 ? v.trim() : null);
        let storedId: number | null = null;
        try {
          storedId = await insertEstimate({
            fullName: input.fullName,
            email: input.email,
            phone: clean(input.phone),
            projectType: input.projectType,
            propertyType: clean(input.propertyType),
            location: clean(input.location),
            budget: clean(input.budget),
            preferredStartDate: clean(input.preferredStartDate),
            description: clean(input.description),
            attachmentName: clean(input.attachmentName),
          });
        } catch (error) {
          console.error("[estimates.create] insert failed:", error);
        }
        // When no database is configured (static demo / Vercel without DATABASE_URL)
        // we still acknowledge the inquiry so the frontend demo flow completes.
        return { success: true, stored: storedId !== null, reference: storedId } as const;
      }),
  }),

  newsletter: router({
    subscribe: publicProcedure
      .input(z.object({ email: z.string().trim().email("Please enter a valid email address").max(320) }))
      .mutation(async ({ input }) => {
        let stored = false;
        try {
          stored = await subscribeNewsletter({ email: input.email });
        } catch (error) {
          console.error("[newsletter.subscribe] failed:", error);
        }
        return { success: true, stored } as const;
      }),
  }),
});

export type AppRouter = typeof appRouter;
