export default function ProductSpecifications() {
  return (
    <section
      id="specifications"
      className="w-full bg-[#231f1b] text-[#f5f0e8] py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-14">Product Specifications</h1>

        <Section title="Brass Round Rod (Per Feet Weight)">
          <ItemList
            items={[
              "06mm",
              "08mm",
              "10mm",
              "12mm",
              '1/2\" – 12.7mm',
              '5/8\" – 16.0mm',
            ]}
          />
        </Section>

        <Section title="Brass Flat / Strip (Per Feet Weight)">
          <ItemList
            items={[
              "1/4 × 1/8 – 0.055kg",
              "1/2 × 1/8 – 0.110kg",
              "1/2 × 1/4 – 0.220kg",
              "3/4 × 1/8 – 0.170kg",
              "3/4 × 1/4 – 0.320kg",
              "1 × 1/8 – 0.220kg",
              "1 × 1/4 – 0.440kg",
              "32mm × 3mm – 0.280kg",
              "32mm × 6mm – 0.550kg",
              "38mm × 3mm – 0.330kg",
              "38mm × 6mm – 0.660kg",
              "38mm × 8mm – 0.880kg",
            ]}
          />
        </Section>

        <Section title="Brass Square Rod (Per Feet Weight)">
          <ItemList
            items={[
              "4.0mm – 0.060kg",
              "5.0mm – 0.070kg",
              "6.0mm – 0.090kg",
              "8.0mm – 0.180kg",
              "10.0mm – 0.260kg",
              "12.0mm – 0.400kg",
            ]}
          />
        </Section>

        <Section title="Brass Sheet (14 × 48) – Weight Per Sheet">
          <ItemList
            items={[
              "6.0mm – 24kg",
              "5.0mm – 19kg",
              "4.0mm – 16kg",
              "3.0mm – 11.6kg",
              "2.5mm – 9.50kg",
              "2.0mm – 7.80kg",
              "1.8mm – 7.0kg",
              "1.6mm – 6.1kg",
              "1.5mm – 5.8kg",
              "1.4mm – 5.5kg",
              "1.2mm – 4.7kg",
              "1.0mm – 4.0kg",
              "0.9mm – 3.5kg",
              "0.8mm – 3.1kg",
              "0.7mm – 2.7kg",
              "0.6mm – 2.3kg",
              "0.55mm – 2.1kg",
              "0.50mm – 1.9kg",
              "0.45mm – 1.75kg",
              "0.40mm – 1.50kg",
              "0.30mm – 1.15kg",
              "0.27mm – 0.95kg",
              "0.23mm – 0.80kg",
              "0.20mm – 0.70kg",
              "0.15mm – 0.50kg",
              "0.12mm – 0.40kg",
            ]}
          />
        </Section>

        <Section title="Copper Bus Bar Flat (12 Feet Standard Length)">
          <ItemList
            items={[
              "25 × 6mm – 5.300kg",
              "25 × 10mm – 8.700kg",
              "25 × 12mm – 10.600kg",
              "32 × 10mm – 11.100kg",
              "32 × 12mm – 13.500kg",
              "40 × 10mm – 13.900kg",
              "50 × 8mm – 13.900kg",
              "50 × 10mm – 17.400kg",
              "50 × 12mm – 21.200kg",
              "60 × 6mm – 12.500kg",
              "60 × 10mm – 20.000kg",
              "60 × 12mm – 25.000kg",
              "75 × 6mm – 14.700kg",
              "75 × 8mm – 19.600kg",
              "75 × 10mm – 24.500kg",
              "75 × 12mm – 29.400kg",
              "100 × 10mm – 32.600kg",
              "100 × 12mm – 39.200kg",
            ]}
          />
        </Section>

        <Section title="Copper Round Rod (Per Feet Weight)">
          <ItemList
            items={[
              '12.7mm / 1/2" – 0.380kg',
              '16.0mm / 5/8" – 0.600kg',
              '19mm / 3/4" – 0.800kg',
              '22mm / 7/8" – 1.000kg',
              '25mm / 1" – 1.400kg',
            ]}
          />
        </Section>

        <Section title="Copper Wire (Bare)">
          <ItemList
            items={[
              "0 SWG – 8.23mm – 550g",
              "2 SWG – 7.01mm – 350g",
              "4 SWG – 5.90mm – 250g",
              "6 SWG – 4.87mm – 200g",
              "8 SWG – 4.07mm – 125g",
              "10 SWG – 3.25mm – 100g",
              "12 SWG – 2.65mm – 50g",
              "14 SWG – 2.03mm – 30g",
              "16 SWG – 1.60mm – 20g",
              "18 SWG – 1.20mm – 10g",
              "20 SWG – 0.90mm",
              "22 SWG – 0.70mm",
              "25 SWG – 0.50mm",
              "32 SWG – 0.25mm",
            ]}
          />
        </Section>

        <Section title="Brass Square Pipe (Per Feet Weight)">
          <ItemList
            items={[
              '1/2" – 16g – 0.300kg',
              '5/8" – 16g – 0.230kg',
              '3/4" – 16g – 0.280kg',
              '1" – 16g – 0.400kg',
              '1¼" – 16g – 0.500kg',
              '1½" – 16g – 0.600kg',
              '2" – 16g – 0.900kg',
            ]}
          />
        </Section>
      </div>
    </section>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-16">
      <h2 className="text-2xl font-semibold mb-4 border-b border-[#d4af37] pb-2">
        {title}
      </h2>
      {children}
    </div>
  );
}

function ItemList({ items }) {
  return (
    <ul className="list-disc ml-6 space-y-2 text-[#c9b896]">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
