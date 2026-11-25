"use client";

import { useState, type FormEvent } from "react";
import { submitInquiry, type SubmitResult } from "@/lib/forms/submitInquiry";
import { siteConfig } from "@/data/site";

const routes = ["machame", "lemosho", "marangu", "rongai", "northern-circuit", "umbwe"];

export default function ReviewForm() {
  const [trip, setTrip] = useState("kilimanjaro");
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setSubmitting(true);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const consent = form.get("reviewConsent") === "on";
    const body = String(form.get("reviewBody") ?? "").trim();
    if (!consent || body.length < 40) {
      setResult({ status: "error", message: !consent ? "Please agree before sending your review." : "Please write at least 40 characters about your experience." });
      setSubmitting(false);
      return;
    }
    const payload = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      country: String(form.get("country") ?? "").trim(),
      trip,
      route: String(form.get("route") ?? ""),
      month: String(form.get("month") ?? ""),
      rating: Number(form.get("rating")),
      reviewTitle: String(form.get("reviewTitle") ?? "").trim(),
      reviewBody: body,
      bookingReference: String(form.get("bookingReference") ?? "").trim(),
      photo: String(form.get("photo") ?? "").trim(),
      reviewConsent: consent,
      website: String(form.get("website") ?? ""),
      subject: "Client review submission",
    };
    const response = await submitInquiry("review", payload);
    setResult(response);
    setSubmitting(false);
    if (response.status === "sent") {
      formElement.reset();
      setTrip("kilimanjaro");
    }
  }

  return (
    <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      {result?.status === "sent" ? <p role="status" className="rounded-2xl bg-forest p-5 font-semibold text-white">Thank you. Your review has been sent to our team.</p> : null}
      {result?.status === "error" ? <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">{result.message}</p> : null}
      {result?.status === "fallback" ? <div role="status" className="mb-4 rounded-2xl bg-gold/15 p-4 text-sm leading-6 text-earth"><p>Your review could not be sent automatically. Use one of these options to send it to our team:</p><div className="mt-3 flex flex-wrap gap-3"><a href={result.mailtoUrl} className="inline-flex min-h-11 items-center rounded-full bg-terracotta px-4 font-semibold text-white">Send by email</a><a href={result.whatsappUrl} className="inline-flex min-h-11 items-center rounded-full border border-terracotta px-4 font-semibold text-terracotta">Send by WhatsApp</a></div></div> : null}
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-earth">Name to show<input name="name" required minLength={2} maxLength={100} autoComplete="name" className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3" /></label>
          <label className="text-sm font-semibold text-earth">Email, not published<input name="email" type="email" required autoComplete="email" className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3" /></label>
          <label className="text-sm font-semibold text-earth">Country<input name="country" autoComplete="country-name" className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3" /></label>
          <label className="text-sm font-semibold text-earth">Trip<select name="trip" value={trip} onChange={(event) => setTrip(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3"><option value="kilimanjaro">Kilimanjaro</option><option value="meru">Mount Meru</option><option value="safari">Safari</option><option value="zanzibar">Zanzibar</option><option value="combo">Combination trip</option></select></label>
          {trip === "kilimanjaro" ? <label className="text-sm font-semibold text-earth">Route<select name="route" required className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3"><option value="">Select a route</option>{routes.map((route) => <option key={route} value={route}>{route.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ")}</option>)}</select></label> : null}
          <label className="text-sm font-semibold text-earth">Month of trip<input name="month" type="month" required className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3" /></label>
        </div>
        <fieldset><legend className="text-sm font-semibold text-earth">Your rating</legend><div role="radiogroup" aria-label="Rating from one to five stars" className="mt-2 flex gap-2">{[1, 2, 3, 4, 5].map((rating) => <label key={rating} className="flex min-h-11 cursor-pointer items-center gap-1 rounded-full border border-sand px-3 has-[:checked]:border-gold has-[:checked]:bg-gold/20"><input type="radio" name="rating" value={rating} required className="accent-terracotta" /><span aria-hidden="true" className="text-gold">★</span><span className="sr-only">{rating} star{rating === 1 ? "" : "s"}</span><span className="text-sm text-earth">{rating}</span></label>)}</div></fieldset>
        <label className="block text-sm font-semibold text-earth">Title, optional<input name="reviewTitle" maxLength={120} className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3" /></label>
        <label className="block text-sm font-semibold text-earth">Your review<textarea name="reviewBody" required minLength={40} maxLength={5000} rows={6} className="mt-1 w-full rounded-xl border border-sand p-3" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-earth">Booking reference, optional<input name="bookingReference" className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3" /></label>
          <label className="text-sm font-semibold text-earth">Photo link, optional<input name="photo" type="url" className="mt-1 min-h-11 w-full rounded-xl border border-sand px-3" /></label>
        </div>
        <label className="flex items-start gap-3 text-sm leading-6 text-muted"><input type="checkbox" name="reviewConsent" required className="mt-1 size-4 accent-terracotta" /><span>I agree that She Roars Africa Safari may publish my review and first name or initials.</span></label>
        <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <p className="text-xs leading-5 text-muted">Your review is sent to our team for review and is not published automatically. Your email and booking reference are not published.</p>
        <button type="submit" disabled={submitting} className="inline-flex min-h-12 items-center justify-center rounded-full bg-terracotta px-6 font-semibold text-white disabled:opacity-60">{submitting ? "Sending…" : "Send your review"}</button>
      </form>
      <p className="mt-5 border-t border-sand pt-4 text-sm text-muted">Send this link to a client: <a className="font-semibold text-terracotta underline" href={`${siteConfig.url}/kilimanjaro/reviews#share`}>{siteConfig.url}/kilimanjaro/reviews#share</a></p>
      <a href={siteConfig.whatsappUrlWithMessage(`Hi, thank you for travelling with us. If you have a minute, we would love your review: ${siteConfig.url}/kilimanjaro/reviews#share`)} className="mt-2 inline-flex min-h-11 items-center font-semibold text-terracotta underline">Share review request on WhatsApp</a>
    </div>
  );
}
