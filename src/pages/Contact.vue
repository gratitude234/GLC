<script setup>
import site from '@/content/site'
const submit = (e) => { e.preventDefault(); alert('Message sent! (Connect to API later)') }
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold">Contact Us</h1>
    <div class="grid md:grid-cols-2 gap-8 mt-6">
      <form class="grid gap-4" @submit="submit">
        <input class="border rounded-lg px-3 py-2" placeholder="Full Name" required />
        <input class="border rounded-lg px-3 py-2" type="tel" placeholder="Phone/WhatsApp" required />
        <input class="border rounded-lg px-3 py-2" type="email" placeholder="Email" />
        <textarea class="border rounded-lg px-3 py-2" rows="5" placeholder="Message" required></textarea>
        <button class="rounded-md bg-brand-600 text-white px-4 py-2 hover:bg-brand-700">Send</button>
      </form>
      <div class="text-sm">
        <div class="font-semibold">Address</div>
        <p class="mt-1">{{ site.contact.address }}</p>
        <div class="font-semibold mt-4">Phone</div>
        <p class="mt-1">{{ site.contact.phone }}</p>
        <div class="font-semibold mt-4">Email</div>
        <p class="mt-1">{{ site.contact.email }}</p>
        <div class="font-semibold mt-4">Hours</div>
        <p class="mt-1">{{ site.contact.hours }}</p>
      </div>
    </div>
  </div>
</template>
