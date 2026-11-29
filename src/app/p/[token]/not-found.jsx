// A product link that no longer opens: the product was removed or paused, the shop is not active, or the link was changed. The customer got it in a chat,
// so the page says what to do next instead of a bare 404: go back to the chat and ask the shop. Never indexed.
export const metadata = { title: "Product not available", robots: { index: false, follow: false } };

export default function ProductGone() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <h1 className="text-xl font-semibold text-neutral-900">This product is not available any more</h1>
      <p className="mt-3 text-sm text-neutral-600">It may have been sold out, removed or changed by the shop. Go back to your chat and ask the shop for the product you want. They will send you a new link.</p>
      <p className="mt-6 text-lg font-semibold text-neutral-900">এই পণ্যটি আর পাওয়া যাচ্ছে না</p>
      <p className="mt-2 text-sm text-neutral-600">পণ্যটি হয়তো শেষ হয়ে গেছে বা দোকান থেকে সরানো হয়েছে। আপনার চ্যাটে ফিরে গিয়ে দোকানকে জানান, তারা নতুন লিংক পাঠিয়ে দেবে।</p>
    </main>
  );
}
