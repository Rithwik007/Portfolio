/** Decorative WhatsApp-style conversation, used when a project has no screenshot. */
const lines: { from: 'user' | 'bot'; text: string }[] = [
  { from: 'user', text: 'Hi! Is paneer biryani available today?' },
  { from: 'bot', text: 'Yes 😊 Paneer biryani is in stock, ₹220. Want to order?' },
  { from: 'user', text: '2 please, for pickup at 8' },
  { from: 'bot', text: 'Done ✅ Order #1042: 2 × Paneer biryani, pickup 8:00 PM.' },
];

export function ChatMock() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_top,rgb(94_234_212/0.12),transparent_70%)] p-6 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-bg/80 p-4 shadow-2xl">
        <div className="mb-3 flex items-center gap-2.5 border-b border-line pb-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-[#25d366] text-sm font-bold text-[#053b1e]">RR</span>
          <div>
            <p className="text-sm font-medium text-fg">RR Restaurant</p>
            <p className="text-[11px] text-success">AI assistant · online</p>
          </div>
        </div>
        <div className="space-y-2">
          {lines.map((l, i) => (
            <p
              key={i}
              className={
                l.from === 'user'
                  ? 'ml-auto w-fit max-w-[80%] rounded-xl rounded-br-sm bg-[#005c4b] px-3 py-1.5 text-xs text-white'
                  : 'w-fit max-w-[80%] rounded-xl rounded-bl-sm bg-surface-hover px-3 py-1.5 text-xs text-fg'
              }
            >
              {l.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
