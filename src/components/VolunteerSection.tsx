import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin } from "lucide-react";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { Input } from "./ui/Input";
import { Label } from "./ui/Label";

const roles = [
  "Saturday Outreach & Meal Distribution",
  "Medical / NHIS Screening Volunteer",
  "Youth Mentorship & Literacy",
  "Logistics, Photography & Media",
];

const cities = ["Accra", "Kumasi", "Tamale", "Takoradi"];

export function VolunteerSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Accra");
  const [role, setRole] = useState(roles[0]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  }

  return (
    <section id="volunteer" className="border-b border-border bg-surface">
      <div className="container">
        <div className="grid lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5 mb-12 lg:mb-0">
            <p className="section-label">Be Part of the Change</p>
            <h2 className="section-heading">
              You don&apos;t have to be wealthy to be kind.
            </h2>
            <p className="section-description">
              You don&apos;t have to change the whole world to make a
              difference. One contribution, one helping hand, one act of love
              can bring hope to someone who needs it most.
            </p>
            <p className="mt-4 text-sm font-semibold text-text">
              Join us. Give with love. Serve with compassion. Together, we give.
              Together, we care. Together, we make a difference.
            </p>

            <ul className="mt-10 space-y-4 text-sm text-text-muted">
              {[
                "Orientation provided for all first-time volunteers",
                "Flexible weekend & weekday outreach shifts",
                "Corporate & church group partnerships welcome",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Card interactive className="p-0 sm:p-0">
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-14 w-14 text-success animate-pulse-slow" />
                    <h3 className="mt-5 font-display text-2xl font-bold text-text">
                      Medaase, {name}!
                    </h3>
                    <p className="mt-3 text-sm text-text-muted">
                      We’ve received your volunteer interest for{" "}
                      <span className="font-semibold text-text">{city}</span>{" "}
                      ({role}). Our coordinator will reach out to{" "}
                      <span className="font-semibold text-text">{email}</span>{" "}
                      before the next outreach.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                      }}
                      className="mt-8 inline-flex items-center gap-2 btn-ghost-border px-6 py-2.5 text-sm"
                    >
                      Register another volunteer
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-display text-xl font-bold text-text">
                      Volunteer Sign-Up
                    </h3>

                    <Input
                      label="Full Name"
                      placeholder="e.g. Kwame Mensah"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Input
                        label="Email Address"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />

                      <div>
                        <Label>City</Label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="select-field"
                        >
                          {cities.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <Label>Preferred Team</Label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="input-field cursor-pointer"
                      >
                        {roles.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      size="lg"
                      className="w-full"
                    >
                      {submitting ? "Submitting…" : "Join Outreach Team"}
                    </Button>
                  </form>
                )}
              </div>
            </Card>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { icon: MapPin, label: "Oxford Street, Osu, Accra" },
                { icon: Mail, label: "hello@streetkindness.org.gh" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <item.icon className="h-4 w-4 shrink-0 text-brand" />
                  <span className="text-sm text-text-muted">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
