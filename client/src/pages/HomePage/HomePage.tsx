import { Catalog } from "@/components/catalog/catalog";

export default function HomePage() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 py-16 px-6">
      <Catalog />
    </section>
  );
}
