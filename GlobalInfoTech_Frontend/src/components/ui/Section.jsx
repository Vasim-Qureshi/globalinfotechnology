
const Section = ({ title, children }) => (
  <section>
    <h2 className="text-xl font-semibold mb-6 border-b pb-2">
      {title}
    </h2>
    {children}
  </section>
);
export default Section;