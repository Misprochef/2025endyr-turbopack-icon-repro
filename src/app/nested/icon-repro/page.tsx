import { IconReproForm } from "../../../components/icon-repro-form";
import { getIconReproCount } from "../../../lib/icon-repro-repository";
import icon from "./icon.png";

export const dynamic = "force-dynamic";

export default async function IconReproPage() {
  const count = await getIconReproCount();
  return (
    <main style={{ padding: 24 }}>
      <h1>Icon repro page</h1>
      <p>Open /nested/icon-repro and watch for a stuck “Compiling…” state.</p>
      <img
        alt="Icon preview"
        src={icon.src}
        width={64}
        height={64}
        style={{ display: "block" }}
      />
      <p>DB probe count: {count ?? "unavailable"}</p>
      <IconReproForm />
    </main>
  );
}
