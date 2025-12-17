export default function PopUpTrigger({ onClick }) {
  return (
    <button
      className="text-medium text-black text-underline bg-white min-w-fit w-auto py-2 px-12 my-4 rounded-2xl hover:bg-white/80 transition-colors 200ms ease-in-out"
      type="button"
      onClick={onClick}
    >
      Je veux mon devis offert
    </button>
  );
}
