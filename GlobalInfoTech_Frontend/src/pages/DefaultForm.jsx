import { useParams } from "react-router-dom";

const DefaultForm = () => {
  const { slug } = useParams();

  return (
    <div className="p-6 mt-20">
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {slug.replace(/-/g, " ")} Form
      </h2>
      <p>This form is under development.</p>
    </div>
  );
};

export default DefaultForm;
