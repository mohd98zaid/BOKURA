import React, { useState, useRef } from "react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteConfig } from "@/config/site";
import { getBusinessConfig } from "@/config/business";
import { trackAnalyticsEvent } from "@/lib/analytics";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; referenceId: string }
  | { status: "unconfigured" }
  | { status: "error"; message: string };

export function InquiryForm({
  sourcePath,
  onSuccess,
  idPrefix = "inq",
}: {
  sourcePath?: string;
  onSuccess?: () => void;
  idPrefix?: string;
}) {
  const { t, lang } = useLanguage();
  const siteConfig = getSiteConfig();
  const business = getBusinessConfig();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [volume, setVolume] = useState("");
  const [painPoint, setPainPoint] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const startedRef = useRef(false);

  const businessTypeOptions =
    lang === "ar"
      ? [
          { value: "Mainland LLC", label: "شركة ذات مسؤولية محدودة (بر رئيسي)" },
          { value: "Free Zone Company", label: "شركة منطقة حرة" },
          { value: "Sole Establishment", label: "مؤسسة فردية" },
          { value: "Startup / Pre-Launch", label: "شركة ناشئة / قيد التأسيس" },
          { value: "Other", label: "أخرى" },
        ]
      : [
          { value: "Mainland LLC", label: "Mainland LLC" },
          { value: "Free Zone Company", label: "Free Zone Company" },
          { value: "Sole Establishment", label: "Sole Establishment" },
          { value: "Startup / Pre-Launch", label: "Startup / Pre-Launch" },
          { value: "Other", label: "Other" },
        ];

  const volumeOptions =
    lang === "ar"
      ? [
          { value: "Under 50", label: "أقل من 50 معاملة / شهر" },
          { value: "50-200", label: "50 – 200 معاملة / شهر" },
          { value: "200-500", label: "200 – 500 معاملة / شهر" },
          { value: "500+", label: "أكثر من 500 معاملة / شهر" },
        ]
      : [
          { value: "Under 50", label: "Under 50 / month" },
          { value: "50-200", label: "50 – 200 / month" },
          { value: "200-500", label: "200 – 500 / month" },
          { value: "500+", label: "500+ / month" },
        ];

  const markFormStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackAnalyticsEvent("inquiry_form_start", {
        lang,
        page_path: sourcePath,
      });
    }
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setEmail("");
    setBusinessType("");
    setVolume("");
    setPainPoint("");
    setHoneypot("");
    setSubmitState({ status: "idle" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState.status === "submitting") return;

    if (!businessType || !volume) {
      setSubmitState({
        status: "error",
        message:
          lang === "ar"
            ? "يرجى اختيار الكيان القانوني وحجم المعاملات الشهرية."
            : "Please select your business structure and estimated monthly transactions.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch(siteConfig.inquiryEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          businessType,
          monthlyTransactions: volume,
          message: painPoint.trim(),
          language: lang,
          sourcePage:
            sourcePath ??
            (typeof window !== "undefined" ? window.location.pathname : "/"),
          website: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        code?: string;
        message?: string;
      };

      if (response.ok && payload.ok) {
        trackAnalyticsEvent("generate_lead", {
          lang,
          page_path: sourcePath,
          business_type: businessType,
        });
        setSubmitState({
          status: "success",
          referenceId: payload.id ?? "confirmed",
        });
        onSuccess?.();
        return;
      }

      if (
        response.status === 503 ||
        payload.code === "DELIVERY_NOT_CONFIGURED" ||
        (response.status === 404 && !payload.code)
      ) {
        setSubmitState({ status: "unconfigured" });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          payload.message ??
          (lang === "ar"
            ? "تعذّر إرسال الطلب. يرجى التحقق من البيانات المدخلة والمحاولة مجدداً."
            : "Unable to deliver your inquiry right now. Please verify your entries and try again."),
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          lang === "ar"
            ? "تعذر الاتصال بالخادم حالياً. يرجى المحاولة مرة أخرى أو التواصل عبر البريد الإلكتروني أو الهاتف أدناه."
            : "Network connection error while reaching the inquiry server. Please retry or contact us directly below.",
      });
    }
  };

  const privacyPath = lang === "ar" ? "/ar/privacy-policy/" : "/privacy-policy/";

  if (submitState.status === "success") {
    return (
      <div className="py-8 text-center" role="status" aria-live="polite">
        <div className="mx-auto w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 border border-emerald-500/50 text-emerald-400">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-display font-semibold text-white">{t.modal.successTitle}</h3>
        <p className="text-gray-300 text-sm mt-2 max-w-md mx-auto">{t.modal.successMsg}</p>
        <p className="text-xs text-gray-500 mt-3">
          {lang === "ar" ? "رقم المرجع:" : "Reference:"} {submitState.referenceId}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={resetForm}
          className="mt-5 border-white/15 text-gray-200 hover:text-white"
        >
          {lang === "ar" ? "إرسال استفسار آخر" : "Send Another Inquiry"}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5" noValidate={false}>
      {/* Honeypot anti-spam field (never filled by real users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-name`} className="text-xs text-gray-300">
            {t.modal.nameLabel}
          </Label>
          <Input
            id={`${idPrefix}-name`}
            name="name"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onFocus={markFormStarted}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.modal.namePlaceholder}
            className="bg-white/5 border-white/15 text-white placeholder:text-gray-400 focus:ring-primary h-10 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-phone`} className="text-xs text-gray-300">
            {t.modal.phoneLabel}
          </Label>
          <Input
            id={`${idPrefix}-phone`}
            name="phone"
            required
            type="tel"
            minLength={7}
            maxLength={30}
            value={phone}
            onFocus={markFormStarted}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.modal.phonePlaceholder}
            className="bg-white/5 border-white/15 text-white placeholder:text-gray-400 focus:ring-primary h-10 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-email`} className="text-xs text-gray-300">
            {t.modal.emailLabel}
          </Label>
          <Input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            maxLength={120}
            value={email}
            onFocus={markFormStarted}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.modal.emailPlaceholder}
            className="bg-white/5 border-white/15 text-white placeholder:text-gray-400 focus:ring-primary h-10 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-btype`} className="text-xs text-gray-300">
            {t.modal.businessTypeLabel}
          </Label>
          <Select value={businessType} onValueChange={setBusinessType}>
            <SelectTrigger
              id={`${idPrefix}-btype`}
              className="bg-white/5 border-white/15 text-white focus:ring-primary h-10 text-sm"
            >
              <SelectValue placeholder={t.modal.businessTypePlaceholder} />
            </SelectTrigger>
            <SelectContent className="bg-[#0a0a12] border-white/15 text-white">
              {businessTypeOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-vol`} className="text-xs text-gray-300">
          {t.modal.transactionsLabel}
        </Label>
        <Select value={volume} onValueChange={setVolume}>
          <SelectTrigger
            id={`${idPrefix}-vol`}
            className="bg-white/5 border-white/15 text-white focus:ring-primary h-10 text-sm"
          >
            <SelectValue placeholder={t.modal.transactionsPlaceholder} />
          </SelectTrigger>
          <SelectContent className="bg-[#0a0a12] border-white/15 text-white">
            {volumeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-pain`} className="text-xs text-gray-300">
          {t.modal.painPointLabel}
        </Label>
        <Textarea
          id={`${idPrefix}-pain`}
          name="message"
          required
          minLength={5}
          maxLength={1500}
          value={painPoint}
          onFocus={markFormStarted}
          onChange={(e) => setPainPoint(e.target.value)}
          placeholder={t.modal.painPointPlaceholder}
          className="bg-white/5 border-white/15 text-white placeholder:text-gray-400 focus:ring-primary min-h-[84px] text-sm resize-y"
        />
      </div>

      {submitState.status === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-200 space-y-2"
        >
          <p>{submitState.message}</p>
          {(business.contact.email || business.contact.phone) && (
            <div className="flex flex-wrap gap-3 text-xs pt-0.5">
              {business.contact.email && (
                <a
                  href={`mailto:${business.contact.email}`}
                  onClick={() => trackAnalyticsEvent("email_click", { lang, page_path: sourcePath })}
                  className="underline text-primary"
                >
                  {business.contact.email}
                </a>
              )}
              {business.contact.phone && (
                <a
                  href={`tel:${business.contact.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  onClick={() => trackAnalyticsEvent("phone_click", { lang, page_path: sourcePath })}
                  className="underline text-primary inline-block tabular-nums"
                >
                  {business.contact.phone}
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {submitState.status === "unconfigured" && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-100 space-y-2"
        >
          <p className="font-semibold text-white">{t.modal.errorTitle}</p>
          <p>{t.modal.notConfiguredMsg}</p>
          {(business.contact.email || business.contact.phone || business.contact.whatsappDigits) ? (
            <div className="flex flex-wrap gap-3 pt-1">
              {business.contact.email && (
                <a
                  href={`mailto:${business.contact.email}`}
                  onClick={() => trackAnalyticsEvent("email_click", { lang, page_path: sourcePath })}
                  className="underline text-primary"
                >
                  {business.contact.email}
                </a>
              )}
              {business.contact.phone && (
                <a
                  href={`tel:${business.contact.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  onClick={() => trackAnalyticsEvent("phone_click", { lang, page_path: sourcePath })}
                  className="underline text-primary inline-block tabular-nums"
                >
                  {business.contact.phone}
                </a>
              )}
              {business.contact.whatsappDigits && (
                <a
                  href={`https://wa.me/${business.contact.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackAnalyticsEvent("whatsapp_click", { lang, page_path: sourcePath })}
                  className="underline text-emerald-300"
                >
                  {t.modal.whatsappFallback}
                </a>
              )}
            </div>
          ) : (
            <p className="text-amber-200/90">
              {lang === "ar"
                ? "يجب على مالك الموقع تفعيل وجهة استلام الطلبات (INQUIRY_WEBHOOK_URL أو RESEND_API_KEY) وبيانات التواصل الرسمية في إعدادات الإنتاج."
                : "Site owner action required: configure server inquiry delivery (INQUIRY_WEBHOOK_URL or RESEND_API_KEY) and verified contact channels in production environment settings."}
            </p>
          )}
        </div>
      )}

      <p className="text-[11px] text-gray-400 leading-relaxed">
        {t.modal.privacyNotice}{" "}
        <Link href={privacyPath} className="text-primary underline hover:text-white">
          {t.footer.privacy}
        </Link>
      </p>

      <Button
        type="submit"
        disabled={submitState.status === "submitting"}
        className="w-full bg-primary hover:bg-primary/90 text-black font-semibold transition-all h-11 text-sm"
      >
        {submitState.status === "submitting" ? t.modal.submitting : t.modal.submit}
      </Button>
    </form>
  );
}
