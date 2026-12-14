সহজ ডিজিটাল — সেটআপ গাইড
===========================

ফাইলসমূহ
- index.html: গ্রাহকদের ওয়েবসাইট
- style.css: ডিজাইন ও মোবাইল responsive layout
- config.js: আপনার WhatsApp নম্বর বসানোর জায়গা
- app.js: সার্ভিস ও অর্ডার ফর্ম
- admin.html / admin.js: একই ব্রাউজারে সার্ভিস ও অর্ডার পরিচালনা

১) WhatsApp নম্বর সেট করুন
config.js খুলে whatsappNumber-এর মান বদলান।
বাংলাদেশি নম্বরের ফরম্যাট: 8801XXXXXXXXX
শুধু সংখ্যা লিখবেন, + বা space নয়।

২) নিজের ব্র্যান্ডিং
index.html ও admin.html-এ "সহজ ডিজিটাল" নামটি আপনার পছন্দমতো বদলাতে পারেন।
সার্ভিস, বর্ণনা ও মূল্য admin প্যানেল থেকে যোগ/সম্পাদনা করতে পারবেন (শুধু সেই ব্রাউজারে)।

৩) Vercel-এ ফ্রি হোস্টিং
- vercel.com-এ লগইন করুন।
- New Project নির্বাচন করে এই ফোল্ডারটি GitHub repository-তে push করে Import করুন।
- Framework Preset: Other; Build Command ও Output Directory ফাঁকা/ডিফল্ট রাখুন।
- Deploy চাপুন।
এটি static website; কোনো build command লাগবে না।

৪) অর্ডার কীভাবে পাবেন
গ্রাহক সার্ভিস বেছে ফর্ম পূরণ করে WhatsApp-এ যাবেন। WhatsApp-এ Send চাপলে আপনার নম্বরে অর্ডার আসবে।
Admin প্যানেলে একই ব্রাউজারে তৈরি হওয়া অর্ডার দেখা যাবে।

গুরুত্বপূর্ণ সীমাবদ্ধতা ও পরবর্তী ধাপ
এই সংস্করণে কোনো সার্ভার বা Firebase database যুক্ত নেই।
- গ্রাহক অন্য ডিভাইস থেকে অর্ডার করলে Admin প্যানেলের local order list-এ দেখা যাবে না।
- localStorage ব্রাউজার/ডিভাইসভিত্তিক; browser data clear করলে মুছে যেতে পারে।
- Admin page-এ login/password নেই; URL জানা থাকলে যে কেউ খুলতে পারে।
- এই কারণে sensitive customer data বা payment details এখানে সংরক্ষণ করবেন না।
সবার অর্ডার এক জায়গায় নিরাপদে দেখতে চাইলে Firebase Firestore + admin authentication যুক্ত করতে হবে।
এই starter project বাস্তব WhatsApp অর্ডার পাঠানোর জন্য তৈরি, কিন্তু কোনো আয় নিশ্চিত করে না।
