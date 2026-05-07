"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, LoaderCircle, Send, X } from "lucide-react";
import Image from "next/image";
import { startTransition, useActionState, useOptimistic, useState } from "react";
import { useFormStatus } from "react-dom";
import { useTranslations } from "next-intl";
import { createBookingAction } from "@/app/actions";
import type { BookingState, Tour } from "@/types/tour";

interface BookingPanelProps {
  tour: Tour;
}

const initialBookingState: BookingState = {
  success: false,
  messageKey: "idleMessage"
};

const customerServiceGifUrl = "https://media1.tenor.com/m/eZUvwXYZYRAAAAAC/atendimento-ao-cliente-atendimento.gif";

function getMinimumTravelDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function SubmitButton(): React.ReactElement {
  const t = useTranslations("booking");
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--clay)] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Send aria-hidden="true" className="size-4" />
      {pending ? t("submitting") : t("submit")}
    </button>
  );
}

interface BookingExperienceOverlayProps {
  bookingState: BookingState;
  isSuccessModalOpen: boolean;
  onClose: () => void;
}

function BookingExperienceOverlay({
  bookingState,
  isSuccessModalOpen,
  onClose
}: BookingExperienceOverlayProps): React.ReactElement {
  const t = useTranslations("booking");
  const { pending } = useFormStatus();
  const isSuccessVisible = bookingState.success && isSuccessModalOpen && !pending;
  const isVisible = pending || isSuccessVisible;

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-[rgba(18,24,20,0.76)] px-5 py-8 text-white backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-24 h-px w-[140vw] origin-left bg-white/12"
            animate={{ x: ["-18%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-24 right-0 h-px w-[140vw] origin-right bg-[var(--gold)]/25"
            animate={{ x: ["16%", "0%"] }}
            transition={{ duration: 4.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          />

          {pending ? (
            <motion.div
              className="relative mx-auto grid w-full max-w-md justify-items-center rounded-[8px] border border-white/15 bg-[rgba(29,42,36,0.94)] p-8 text-center shadow-[0_36px_120px_rgba(0,0,0,0.36)]"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="relative grid size-24 place-items-center">
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-white/15"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.75, 0.2, 0.75] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-full border border-[var(--gold)]/35"
                  animate={{ scale: [1, 0.86, 1], opacity: [0.45, 0.9, 0.45] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <LoaderCircle aria-hidden="true" className="size-9 animate-spin text-[var(--gold)]" />
              </div>
              <h3 className="mt-6 font-display text-4xl leading-tight">{t("pendingTitle")}</h3>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">{t("pendingDescription")}</p>
            </motion.div>
          ) : (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-success-title"
              className="relative mx-auto grid w-full max-w-3xl overflow-hidden rounded-[8px] bg-white text-[var(--foreground)] shadow-[0_40px_140px_rgba(0,0,0,0.4)] md:grid-cols-[0.92fr_1.08fr]"
              initial={{ opacity: 0, y: 34, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 22, scale: 0.98 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={t("closeSuccess")}
                className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white/88 text-[var(--forest)] shadow-[0_10px_30px_rgba(33,36,28,0.16)] transition hover:bg-[var(--gold)]"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
              <div className="relative min-h-80 bg-[var(--linen)] md:min-h-full">
                <Image
                  src={customerServiceGifUrl}
                  alt={t("successImageAlt")}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 38vw, 100vw"
                  className="object-contain p-8"
                />
              </div>
              <div className="p-7 md:p-9">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[var(--background)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--clay)]">
                  <CheckCircle2 aria-hidden="true" className="size-4 text-[var(--moss)]" />
                  {t("successServiceLabel")}
                </div>
                <h3 id="booking-success-title" className="mt-6 font-display text-4xl leading-tight text-[var(--forest)] md:text-5xl">
                  {t("successTitle")}
                </h3>
                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">{t("successDescription")}</p>
                {bookingState.bookingId ? (
                  <div className="mt-7 rounded-[8px] border border-black/10 bg-[var(--background)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
                      {t("bookingReference")}
                    </p>
                    <p className="mt-2 font-semibold text-[var(--forest)]">{bookingState.bookingId}</p>
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--clay)]"
                >
                  {t("closeSuccess")}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function BookingPanel({ tour }: BookingPanelProps): React.ReactElement {
  const t = useTranslations("booking");
  const [state, formAction] = useActionState(createBookingAction, initialBookingState);
  const [dismissedSuccessId, setDismissedSuccessId] = useState<string | null>(null);
  const [optimisticGuestName, setOptimisticGuestName] = useOptimistic<string | null, string | null>(
    null,
    (_currentValue, nextValue) => nextValue
  );
  const statusMessage = optimisticGuestName && !state.success ? `${t("optimisticPrefix")} ${optimisticGuestName}.` : t(state.messageKey);
  const currentSuccessId = state.bookingId ?? "latest-success";
  const isSuccessModalOpen = state.success && dismissedSuccessId !== currentSuccessId;

  function handleFormAction(formData: FormData): void {
    const nextGuestName = formData.get("guestName")?.toString().trim() || null;

    startTransition(() => {
      setDismissedSuccessId(null);
      setOptimisticGuestName(nextGuestName);
      formAction(formData);
    });
  }

  return (
    <aside className="rounded-[8px] border border-black/10 bg-white p-5 shadow-[0_24px_80px_rgba(33,36,28,0.1)] md:p-6">
      <h2 className="font-display text-3xl text-[var(--forest)]">{t("title")}</h2>
      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{t("description")}</p>

      <form action={handleFormAction} className="mt-6 grid gap-4">
        <input type="hidden" name="tourId" value={tour.id} />
        <input type="hidden" name="tourSlug" value={tour.slug} />

        <label className="grid gap-2 text-sm font-semibold text-[var(--forest)]">
          {t("guestName")}
          <input
            required
            name="guestName"
            type="text"
            autoComplete="name"
            placeholder={t("guestNamePlaceholder")}
            className="min-h-12 rounded-[8px] border border-black/10 bg-[var(--background)] px-4 text-sm font-normal outline-none transition focus:border-[var(--gold)]"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[var(--forest)]">
          {t("email")}
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            className="min-h-12 rounded-[8px] border border-black/10 bg-[var(--background)] px-4 text-sm font-normal outline-none transition focus:border-[var(--gold)]"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-[var(--forest)]">
            {t("travelDate")}
            <input
              required
              name="travelDate"
              type="date"
              min={getMinimumTravelDate()}
              className="min-h-12 rounded-[8px] border border-black/10 bg-[var(--background)] px-4 text-sm font-normal outline-none transition focus:border-[var(--gold)]"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-[var(--forest)]">
            {t("partySize")}
            <input
              required
              name="partySize"
              type="number"
              min={1}
              max={tour.maxCapacity}
              defaultValue={Math.min(2, tour.maxCapacity)}
              className="min-h-12 rounded-[8px] border border-black/10 bg-[var(--background)] px-4 text-sm font-normal outline-none transition focus:border-[var(--gold)]"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-semibold text-[var(--forest)]">
          {t("notes")}
          <textarea
            name="notes"
            rows={4}
            placeholder={t("notesPlaceholder")}
            className="resize-none rounded-[8px] border border-black/10 bg-[var(--background)] px-4 py-3 text-sm font-normal outline-none transition focus:border-[var(--gold)]"
          />
        </label>

        <SubmitButton />

        <p className={state.success ? "text-sm font-medium text-[var(--moss)]" : "text-sm text-[var(--muted)]"}>
          {statusMessage}
        </p>

        <BookingExperienceOverlay
          bookingState={state}
          isSuccessModalOpen={isSuccessModalOpen}
          onClose={() => setDismissedSuccessId(currentSuccessId)}
        />
      </form>
    </aside>
  );
}
