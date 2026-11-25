"use client";

type Props = {
  target: string;
  children: string;
};

export default function PrintSectionButton({ target, children }: Props) {
  function printSection() {
    const cleanup = () => {
      delete document.body.dataset.printTarget;
      window.removeEventListener("afterprint", cleanup);
    };

    document.body.dataset.printTarget = target;
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
  }

  return (
    <button
      type="button"
      onClick={printSection}
      className="kili-guide-print-hide min-h-11 rounded-full border border-sand px-4 text-sm font-semibold text-earth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
    >
      {children}
    </button>
  );
}
