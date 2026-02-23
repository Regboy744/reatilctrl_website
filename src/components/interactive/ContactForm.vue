<template>
  <form
    @submit.prevent="handleSubmit"
    class="space-y-6"
  >
    <!-- Success message -->
    <div
      v-if="submitted"
      class="rounded-lg border border-green-200 bg-green-50 p-6 text-center"
    >
      <p class="text-lg font-semibold text-green-800">
        Thank you for getting in touch.
      </p>
      <p class="mt-2 text-green-700">
        We will get back to you within 24 hours.
      </p>
    </div>

    <template v-else>
      <div class="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            for="name"
            class="mb-2 block text-sm font-medium text-navy-900"
          >
            Full Name *
          </label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            class="w-full rounded-lg border border-navy-200 px-4 py-3 text-navy-900 transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none"
            placeholder="John Murphy"
          />
        </div>
        <div>
          <label
            for="email"
            class="mb-2 block text-sm font-medium text-navy-900"
          >
            Email *
          </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="w-full rounded-lg border border-navy-200 px-4 py-3 text-navy-900 transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div class="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            for="company"
            class="mb-2 block text-sm font-medium text-navy-900"
          >
            Company Name
          </label>
          <input
            id="company"
            v-model="form.company"
            type="text"
            class="w-full rounded-lg border border-navy-200 px-4 py-3 text-navy-900 transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none"
            placeholder="Murphy's Centra Group"
          />
        </div>
        <div>
          <label
            for="stores"
            class="mb-2 block text-sm font-medium text-navy-900"
          >
            Number of Stores
          </label>
          <select
            id="stores"
            v-model="form.stores"
            class="w-full rounded-lg border border-navy-200 px-4 py-3 text-navy-900 transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none"
          >
            <option value="">Select...</option>
            <option value="1">1 store</option>
            <option value="2-5">2-5 stores</option>
            <option value="6-10">6-10 stores</option>
            <option value="11-20">11-20 stores</option>
            <option value="20+">20+ stores</option>
          </select>
        </div>
      </div>

      <div>
        <label
          for="interest"
          class="mb-2 block text-sm font-medium text-navy-900"
        >
          What are you interested in?
        </label>
        <select
          id="interest"
          v-model="form.interest"
          class="w-full rounded-lg border border-navy-200 px-4 py-3 text-navy-900 transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none"
        >
          <option value="">Select...</option>
          <option value="procurement">Procurement Automation (Price Check)</option>
          <option value="price-management">Price Management</option>
          <option value="invoice-processing">Invoice Processing (OCR)</option>
          <option value="price-changes">Price Change Automation</option>
          <option value="cost-retrieval">Cost Retrieval</option>
          <option value="consulting">Consulting & Analytics</option>
          <option value="integration">Systems Integration</option>
          <option value="custom-dev">Custom Development</option>
          <option value="full-solution">Full Solution (multiple products)</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label
          for="message"
          class="mb-2 block text-sm font-medium text-navy-900"
        >
          Tell us about your needs
        </label>
        <textarea
          id="message"
          v-model="form.message"
          rows="4"
          class="w-full rounded-lg border border-navy-200 px-4 py-3 text-navy-900 transition-colors focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none"
          placeholder="How many suppliers do you use? What problems are costing you the most time or money?"
        ></textarea>
      </div>

      <button
        type="submit"
        :disabled="loading"
        class="w-full cursor-pointer rounded-lg bg-green-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {{ loading ? 'Sending...' : 'Send Message' }}
      </button>

      <!-- Error message -->
      <div
        v-if="errorMsg"
        class="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-sm text-red-700"
      >
        {{ errorMsg }}
      </div>

      <p class="text-center text-xs text-navy-400">
        We typically respond within 24 hours.
      </p>
    </template>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const DEFAULT_SUPABASE_URL = 'https://uljnnybgvsxvzafunpri.supabase.co'
const configuredEndpoint = import.meta.env.PUBLIC_CONTACT_FORM_ENDPOINT?.trim()
const configuredSupabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL?.trim()
const supabaseBaseUrl = (configuredSupabaseUrl || DEFAULT_SUPABASE_URL).replace(/\/$/, '')
const EDGE_FN_URL = configuredEndpoint || `${supabaseBaseUrl}/functions/v1/contact-form`

const submitted = ref(false)
const loading = ref(false)
const errorMsg = ref('')

const form = reactive({
  name: '',
  email: '',
  company: '',
  stores: '',
  interest: '',
  message: '',
})

async function handleSubmit() {
  loading.value = true
  errorMsg.value = ''

  try {
    const res = await fetch(EDGE_FN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        company: form.company,
        stores: form.stores,
        interest: form.interest,
        message: form.message,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      errorMsg.value = data.error || 'Something went wrong. Please try again.'
      return
    }

    submitted.value = true
  } catch {
    errorMsg.value = 'Network error. Please check your connection or email us directly at info@retailctrl.com.'
  } finally {
    loading.value = false
  }
}
</script>
