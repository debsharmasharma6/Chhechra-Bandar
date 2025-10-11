// Google Workbox লাইব্রেরি ইম্পোর্ট করা হচ্ছে
importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.4.1/workbox-sw.js');

// Workbox ব্যবহার করে ক্যাশিং রুট সেট আপ করা হচ্ছে
workbox.routing.registerRoute(
  // ক্যাশ করার নিয়ম: নেভিগেশন রিকোয়েস্ট (যেমন: index.html)
  ({ request }) => request.mode === 'navigate',
  // ক্যাশিং স্ট্র্যাটেজি: StaleWhileRevalidate
  // এটি প্রথমে ক্যাশ থেকে দেখাবে এবং ব্যাকগ্রাউন্ডে নতুন ডেটার জন্য নেটওয়ার্ক চেক করবে।
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: 'pwabuilder-pages',
  })
);

workbox.routing.registerRoute(
  // ক্যাশ করার নিয়ম: ছবি (jpg, jpeg, png, etc.)
  ({ request }) => request.destination === 'image',
  // ক্যাশিং স্ট্র্যাটেজি: CacheFirst
  // একবার ক্যাশ হয়ে গেলে, নেটওয়ার্ক চেক না করে সরাসরি ক্যাশ থেকেই লোড হবে।
  new workbox.strategies.CacheFirst({
    cacheName: 'pwabuilder-images',
    plugins: [
      new workbox.expiration.ExpirationPlugin({
        maxEntries: 60, // সর্বোচ্চ ৬০টি ছবি ক্যাশ করা হবে
        maxAgeSeconds: 30 * 24 * 60 * 60, // ৩০ দিন পর্যন্ত ক্যাশে থাকবে
      }),
    ],
  })
);

// Service worker-কে দ্রুত অ্যাক্টিভেট করার জন্য
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
