import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { scholars, findScholar } from "@/data/scholars";
import { services, findService } from "@/data/services";
import { ArrowRight, Check, CreditCard, CalendarDays, MapPin } from "lucide-react";
import { toast } from "sonner";

type Mode = "online" | "in-person";

const Booking = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const [scholarId, setScholarId] = useState(params.get("scholar") || scholars[0].id);
  const [serviceId, setServiceId] = useState(params.get("service") || services[0].id);
  const [mode, setMode] = useState<Mode>("in-person");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);

  const scholar = findScholar(scholarId)!;
  const service = findService(serviceId)!;

  const slots = useMemo(() => ["06:00", "08:30", "11:00", "16:00", "18:30"], []);

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split("T")[0];

  const handlePay = () => {
    if (!date || !slot || !name || !phone) {
      toast.error("Please fill all booking details first");
      return;
    }
    setProcessing(true);
    // Mock payment
    setTimeout(() => {
      const ref = "VBT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      navigate(`/booking/confirmed?ref=${ref}&scholar=${scholarId}&service=${serviceId}&date=${date}&slot=${slot}`);
    }, 1400);
  };

  return (
    <div className="container py-12 lg:py-20 max-w-5xl">
      <Link to="/scholars" className="text-sm text-earth/60 hover:text-saffron mb-6 inline-block">
        ← Back
      </Link>
      <h1 className="font-serif text-4xl lg:text-5xl text-kumkum italic mb-3">Book your ritual.</h1>
      <p className="text-earth/70 mb-10">Three quick steps to secure your sacred date.</p>

      {/* Stepper */}
      <div className="flex items-center gap-3 mb-10">
        {["Service", "Schedule", "Payment"].map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <div key={label} className="flex items-center gap-3">
              <div
                className={`size-9 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                  done ? "bg-saffron text-accent-foreground" : active ? "bg-kumkum text-sand" : "bg-secondary text-earth/40"
                }`}
              >
                {done ? <Check className="size-4" /> : n}
              </div>
              <span className={`text-sm font-semibold ${active || done ? "text-kumkum" : "text-earth/40"}`}>{label}</span>
              {n < 3 && <div className="w-8 h-px bg-border" />}
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="bg-card rounded-3xl p-6 lg:p-8 border border-border/60 shadow-soft">
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-saffron block mb-3">Choose Service</label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-4 py-3.5 bg-secondary/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — from ₹{s.startingPrice.toLocaleString("en-IN")}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-earth/60 mt-2 leading-relaxed">{service.description}</p>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-saffron block mb-3">Choose Scholar</label>
                <div className="grid sm:grid-cols-3 gap-3">
                  {scholars.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setScholarId(s.id)}
                      className={`text-left p-3 rounded-2xl border-2 transition-all ${
                        scholarId === s.id ? "border-saffron bg-saffron/5" : "border-border/60 hover:border-saffron/40"
                      }`}
                    >
                      <img src={s.image} alt={s.name} className="aspect-square w-full object-cover rounded-xl mb-3" />
                      <p className="font-serif text-sm text-kumkum leading-tight">{s.name}</p>
                      <p className="text-[11px] text-earth/50 mt-1">{s.tradition}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-saffron block mb-3">Mode</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["in-person", "online"] as Mode[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`p-4 rounded-xl border-2 text-sm font-semibold capitalize transition-all ${
                        mode === m ? "border-saffron bg-saffron/5 text-kumkum" : "border-border/60 text-earth/60"
                      }`}
                    >
                      {m === "in-person" ? "In Person (at home)" : "Online (live video)"}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={() => setStep(2)} className="w-full py-4 bg-kumkum text-sand rounded-2xl font-bold hover:bg-saffron transition-colors inline-flex items-center justify-center gap-2">
                Continue <ArrowRight className="size-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-saffron block mb-3">Pick a Date</label>
                <input
                  type="date"
                  min={minDateStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3.5 bg-secondary/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-saffron block mb-3">Auspicious Slot</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {slots.map((sl) => (
                    <button
                      key={sl}
                      onClick={() => setSlot(sl)}
                      className={`py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                        slot === sl ? "border-saffron bg-saffron text-accent-foreground" : "border-border/60 text-earth/70 hover:border-saffron/40"
                      }`}
                    >
                      {sl}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your Name" value={name} onChange={setName} />
                <Field label="Phone" value={phone} onChange={setPhone} type="tel" />
                <div className="sm:col-span-2">
                  <Field label="Email (optional)" value={email} onChange={setEmail} type="email" />
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-4 border-2 border-border rounded-2xl font-semibold text-earth/60">Back</button>
                <button
                  onClick={() => {
                    if (!date || !slot || !name || !phone) {
                      toast.error("Please fill all required fields");
                      return;
                    }
                    setStep(3);
                  }}
                  className="flex-[2] py-4 bg-kumkum text-sand rounded-2xl font-bold hover:bg-saffron transition-colors inline-flex items-center justify-center gap-2"
                >
                  Continue to Payment <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="p-6 bg-secondary/40 rounded-2xl">
                <p className="text-xs uppercase tracking-widest text-earth/50 mb-3">Payment Method (Demo)</p>
                <div className="flex items-center gap-3">
                  <CreditCard className="size-5 text-kumkum" />
                  <span className="font-semibold text-kumkum">Card / UPI / Netbanking</span>
                </div>
                <p className="text-xs text-earth/50 mt-3">
                  No real payment will be charged. This is a demo checkout for the MVP.
                </p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-4 border-2 border-border rounded-2xl font-semibold text-earth/60">Back</button>
                <button
                  onClick={handlePay}
                  disabled={processing}
                  className="flex-[2] py-4 bg-saffron text-accent-foreground rounded-2xl font-bold shadow-saffron hover:scale-[1.01] transition-transform disabled:opacity-60"
                >
                  {processing ? "Processing…" : `Pay ₹${service.startingPrice.toLocaleString("en-IN")}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="bg-gradient-kumkum text-sand rounded-3xl p-6 lg:p-7 self-start sticky top-28 shadow-kumkum">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold mb-5">Booking Summary</p>
          <div className="flex items-center gap-3 mb-5 pb-5 border-b border-sand/10">
            <img src={scholar.image} alt={scholar.name} className="size-14 rounded-full object-cover" />
            <div>
              <p className="font-serif text-lg leading-tight">{scholar.name}</p>
              <p className="text-xs text-sand/60">{scholar.tradition}</p>
            </div>
          </div>
          <Row label="Ritual" value={service.name} />
          <Row label="Sanskrit" value={service.sanskritName} italic />
          <Row label="Mode" value={mode === "online" ? "Online" : "In Person"} />
          <Row label="Duration" value={service.duration} />
          {date && <Row label="Date" value={new Date(date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} icon={<CalendarDays className="size-3.5" />} />}
          {slot && <Row label="Slot" value={slot} />}
          <Row label="Location" value={scholar.location} icon={<MapPin className="size-3.5" />} />
          <div className="border-t border-sand/10 mt-5 pt-5 flex items-center justify-between">
            <span className="text-sand/60 text-sm">Total</span>
            <span className="font-serif text-2xl text-gold">₹{service.startingPrice.toLocaleString("en-IN")}</span>
          </div>
        </aside>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) => (
  <div>
    <label className="text-xs font-bold uppercase tracking-widest text-saffron block mb-2">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 bg-secondary/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
    />
  </div>
);

const Row = ({ label, value, italic, icon }: { label: string; value: string; italic?: boolean; icon?: React.ReactNode }) => (
  <div className="flex items-start justify-between gap-3 mb-3 text-sm">
    <span className="text-sand/60 inline-flex items-center gap-1.5">{icon}{label}</span>
    <span className={`text-sand text-right ${italic ? "font-serif italic" : "font-medium"}`}>{value}</span>
  </div>
);

export default Booking;
