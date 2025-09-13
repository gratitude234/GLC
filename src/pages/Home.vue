<script setup>
import { RouterLink } from 'vue-router'
import { ref } from 'vue'
import site from '@/content/site'

// Fallbacks so the page still looks good if some content is missing
const heroAlt = site?.media?.heroAlt || `${site?.name || 'Our School'} campus photo`
const programs = site?.programs || ['Chess', 'Coding', 'Debate', 'Entrepreneurship']
const supportText = site?.support || 'We keep parents informed and every learner supported.'
const directorName = site?.director?.name || 'School Director'
const directorWelcome = site?.director?.welcome || 'Welcome to our community—where academic excellence meets character and care.'
const admissionsCta = site?.admissions?.cta || 'Apply Now'

// Optional: small stats strip. Replace with real numbers in your site content.
const stats = site?.performance?.stats || [
  { label: 'WAEC/NECO Distinctions', value: '90%+' },
  { label: 'Clubs & Programmes', value: String(programs.length) },
  { label: 'Students / Class', value: '≤ 25' },
]

// Optional: admissions steps (used if site.admissions.steps is missing)
const steps = site?.admissions?.steps || [
  { title: 'Pick up form', detail: 'Apply online or visit campus.' },
  { title: 'Entrance assessment', detail: 'Simple placement evaluation.' },
  { title: 'Interview', detail: 'Meet our academic team.' },
  { title: 'Enrollment', detail: 'Complete documentation & fees.' },
]
</script>

<template>
  <section class="font-sans text-[#1F2A37]">
    <!-- ===== Hero ===== -->
    <div class="relative text-white">
      <img :src="site.media?.heroImage" :alt="heroAlt" class="w-full h-[360px] md:h-[520px] object-cover" />
      <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/40 to-black/70"></div>

      <div class="absolute inset-0">
        <div class="max-w-6xl mx-auto h-full px-4 grid place-items-end pb-10">
          <div class="max-w-3xl">
            <h1 class="font-display text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-sm">
              {{ site.name || 'Great Landmark College' }}
            </h1>
            <p class="mt-3 text-lg md:text-xl text-white/90">
              {{ site.valueProp || 'Vision and Passion—shaping bright minds and strong character.' }}
            </p>

            <div class="mt-6 flex flex-wrap gap-3">
              <RouterLink
                to="/admissions"
                aria-label="Go to admissions"
                class="inline-flex items-center rounded-xl bg-brand-600 text-white px-5 py-2.5 font-semibold shadow hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {{ admissionsCta }}
              </RouterLink>
              <RouterLink
                to="/about"
                class="inline-flex items-center rounded-xl border border-white/60 px-5 py-2.5 backdrop-blur-sm hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Learn More
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== Trust / Stats strip ===== -->
    <div class="bg-white">
      <div class="max-w-6xl mx-auto px-4 -mt-8 md:-mt-10">
        <div class="grid grid-cols-3 gap-3 md:gap-6">
          <div
            v-for="(s, i) in stats"
            :key="i"
            class="bg-white rounded-2xl shadow/50 shadow-sm p-5 md:p-6 border border-slate-100 text-center"
          >
            <div class="text-2xl md:text-3xl font-extrabold text-brand-700">{{ s.value }}</div>
            <div class="mt-1 text-[13px] md:text-sm text-slate-600">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== Three pillars ===== -->
    <section aria-labelledby="pillars" class="max-w-6xl mx-auto px-4 pt-10 md:pt-14">
      <h2 id="pillars" class="sr-only">Our pillars</h2>
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 group hover:-translate-y-0.5 transition">
          <div class="text-3xl">🎓</div>
          <h3 class="font-semibold text-lg mt-2">Academic Excellence</h3>
          <p class="text-sm mt-2 text-slate-600">Modern curriculum, experienced teachers and results you can trust.</p>
        </div>
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 group hover:-translate-y-0.5 transition">
          <div class="text-3xl">🧭</div>
          <h3 class="font-semibold text-lg mt-2">Character & Leadership</h3>
          <p class="text-sm mt-2 text-slate-600">Discipline, values and service are at the heart of school life.</p>
        </div>
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 group hover:-translate-y-0.5 transition">
          <div class="text-3xl">🤝</div>
          <h3 class="font-semibold text-lg mt-2">Community & Care</h3>
          <p class="text-sm mt-2 text-slate-600">{{ supportText }}</p>
        </div>
      </div>
    </section>

    <!-- ===== Programs & Performance ===== -->
    <section aria-labelledby="programs" class="max-w-6xl mx-auto px-4 py-12 md:py-14 grid md:grid-cols-2 gap-6">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 id="programs" class="font-semibold text-lg">Signature Programmes</h3>
        <ul class="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
          <li
            v-for="p in programs"
            :key="p"
            class="px-3 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200"
          >
            {{ p }}
          </li>
        </ul>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 class="font-semibold text-lg">Performance</h3>
        <p class="text-sm mt-2 text-slate-700">{{ site?.performance?.summary || 'Consistently strong exam outcomes backed by active mentorship and practice.' }}</p>
        <img
          :src="site.media?.gallery?.[1] || 'https://placehold.co/640x360?text=Campus+Lab'"
          alt="School facility"
          class="rounded-xl mt-4 w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>

    <!-- ===== Admissions steps ===== -->
    <section aria-labelledby="admissions" class="max-w-6xl mx-auto px-4 py-4 md:py-6">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
        <div class="flex items-center justify-between gap-4">
          <h3 id="admissions" class="font-semibold text-lg">Admissions — How it works</h3>
          <RouterLink
            to="/admissions"
            class="inline-flex items-center rounded-lg bg-brand-50 text-brand-800 px-3 py-1.5 text-sm font-semibold border border-brand-200 hover:bg-brand-100"
          >
            {{ admissionsCta }}
          </RouterLink>
        </div>
        <ol class="mt-5 grid md:grid-cols-4 gap-4">
          <li v-for="(s, i) in steps" :key="i" class="relative bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div class="w-8 h-8 grid place-items-center rounded-full bg-brand-600 text-white text-sm font-bold absolute -top-3 -left-3 shadow">{{ i + 1 }}</div>
            <div class="font-semibold">{{ s.title }}</div>
            <p class="text-sm mt-1 text-slate-600">{{ s.detail }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ===== Director's welcome ===== -->
    <section aria-labelledby="director" class="max-w-6xl mx-auto px-4 py-10 md:py-14">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 grid md:grid-cols-[120px_1fr] gap-6 items-start">
        <img
          :src="site.media?.director || 'https://placehold.co/160x160?text=Director'"
          alt="Photo of the Director"
          class="rounded-full w-28 h-28 object-cover"
          loading="lazy"
          decoding="async"
        />
        <div>
          <div id="director" class="font-semibold">Director's Welcome — {{ directorName }}</div>
          <p class="text-slate-700 mt-2 leading-relaxed">{{ directorWelcome }}</p>
        </div>
      </div>
    </section>

    <!-- ===== Admissions CTA strip ===== -->
    <section class="bg-brand-700 text-white">
      <div class="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center gap-4 justify-between">
        <div class="text-lg md:text-xl font-semibold">Ready to join the GLC family?</div>
        <RouterLink
          to="/admissions"
          class="inline-flex items-center rounded-xl bg-white text-brand-800 px-5 py-2.5 font-semibold shadow hover:shadow-md"
        >
          {{ admissionsCta }}
        </RouterLink>
      </div>
    </section>
  </section>
</template>
