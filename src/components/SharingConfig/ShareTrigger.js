export default function ShareTrigger({ onClick }) {
  return (
    <button
      className="text-medium text-black text-underline bg-white min-w-fit w-auto py-2 px-12 my-4 rounded-2xl"
      type="button"
      onClick={onClick}
    >
      Je veux mon devis offert
    </button>
  );
}
