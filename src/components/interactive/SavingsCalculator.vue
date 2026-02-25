<template>
  <div class="rounded-lg border border-navy-100 bg-white p-6 shadow-lg sm:p-8">
    <h3 class="text-2xl font-bold text-navy-900">Estimate your potential impact</h3>
    <p class="mt-2 text-navy-500">
      Use this quick model to estimate the upside of implementing stronger procurement, pricing, and invoice workflows.
    </p>

    <!-- Inputs -->
    <div class="mt-8 space-y-8">
      <!-- Number of stores -->
      <div>
        <div class="flex items-center justify-between">
          <label class="text-sm font-semibold text-navy-800">Number of stores</label>
          <span class="rounded-md bg-navy-50 px-3 py-1 text-sm font-bold text-navy-900">
            {{ stores }}
          </span>
        </div>
        <input
          v-model.number="stores"
          type="range"
          min="1"
          max="30"
          step="1"
          class="mt-3 w-full accent-green-600"
        />
        <div class="mt-1 flex justify-between text-xs text-navy-400">
          <span>1</span>
          <span>30</span>
        </div>
      </div>

      <!-- Weekly order value per store -->
      <div>
        <div class="flex items-center justify-between">
          <label class="text-sm font-semibold text-navy-800">Average weekly order per store</label>
          <span class="rounded-md bg-navy-50 px-3 py-1 text-sm font-bold text-navy-900">
            &euro;{{ weeklyOrder.toLocaleString() }}
          </span>
        </div>
        <input
          v-model.number="weeklyOrder"
          type="range"
          min="5000"
          max="80000"
          step="1000"
          class="mt-3 w-full accent-green-600"
        />
        <div class="mt-1 flex justify-between text-xs text-navy-400">
          <span>&euro;5,000</span>
          <span>&euro;80,000</span>
        </div>
      </div>

      <!-- Number of suppliers -->
      <div>
        <div class="flex items-center justify-between">
          <label class="text-sm font-semibold text-navy-800">Number of suppliers</label>
          <span class="rounded-md bg-navy-50 px-3 py-1 text-sm font-bold text-navy-900">
            {{ suppliers }}
          </span>
        </div>
        <input
          v-model.number="suppliers"
          type="range"
          min="1"
          max="8"
          step="1"
          class="mt-3 w-full accent-green-600"
        />
        <div class="mt-1 flex justify-between text-xs text-navy-400">
          <span>1</span>
          <span>8</span>
        </div>
      </div>

      <!-- Hours per week on manual ordering -->
      <div>
        <div class="flex items-center justify-between">
          <label class="text-sm font-semibold text-navy-800">Manual ordering hours per week (per store)</label>
          <span class="rounded-md bg-navy-50 px-3 py-1 text-sm font-bold text-navy-900">
            {{ manualHours }}h
          </span>
        </div>
        <input
          v-model.number="manualHours"
          type="range"
          min="2"
          max="20"
          step="1"
          class="mt-3 w-full accent-green-600"
        />
        <div class="mt-1 flex justify-between text-xs text-navy-400">
          <span>2h</span>
          <span>20h</span>
        </div>
      </div>
    </div>

    <!-- Divider -->
    <div class="my-8 border-t border-navy-100" />

    <!-- Results -->
    <div class="space-y-6">
      <h4 class="text-lg font-bold text-navy-900">Your estimated annual impact</h4>

      <!-- Procurement savings -->
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="font-semibold text-navy-800">Procurement savings</p>
          <p class="mt-0.5 text-sm text-navy-500">
            Better prices through automated supplier comparison
          </p>
        </div>
        <span class="shrink-0 text-lg font-bold text-green-600">
          &euro;{{ procurementSavings.toLocaleString() }}
        </span>
      </div>

      <!-- Time savings -->
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="font-semibold text-navy-800">Time savings</p>
          <p class="mt-0.5 text-sm text-navy-500">
            {{ timeSavedHoursPerYear.toLocaleString() }} hours per year freed up across all stores
          </p>
        </div>
        <span class="shrink-0 text-lg font-bold text-green-600">
          &euro;{{ timeSavingsValue.toLocaleString() }}
        </span>
      </div>

      <!-- Invoice error savings -->
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="font-semibold text-navy-800">Invoice error recovery</p>
          <p class="mt-0.5 text-sm text-navy-500">
            Catch overcharges and mismatches with OCR processing
          </p>
        </div>
        <span class="shrink-0 text-lg font-bold text-green-600">
          &euro;{{ invoiceErrorSavings.toLocaleString() }}
        </span>
      </div>

      <!-- Total -->
      <div class="rounded-md bg-gradient-to-r from-navy-900 to-navy-800 p-5 text-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-navy-300">Estimated total annual savings</p>
            <p class="mt-1 text-3xl font-extrabold sm:text-4xl">
              &euro;{{ totalSavings.toLocaleString() }}
            </p>
          </div>
          <div class="text-right">
            <p class="text-sm font-medium text-navy-300">Per month</p>
            <p class="mt-1 text-xl font-bold text-green-400">
              &euro;{{ monthlySavings.toLocaleString() }}
            </p>
          </div>
        </div>
        <p class="mt-3 text-xs text-navy-400">
          * Estimates based on average client data. Actual results may vary.
        </p>
      </div>

      <!-- CTA -->
      <div class="text-center">
        <a
          href="/contact"
          class="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-green-700"
        >
          Book a strategy call to validate your estimate
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Input sliders
const stores = ref(5)
const weeklyOrder = ref(25000)
const suppliers = ref(3)
const manualHours = ref(8)

// Calculation constants (conservative estimates based on industry data)
const PROCUREMENT_SAVING_RATE = 0.032 // 3.2% savings on procurement through price comparison
const SUPPLIER_BONUS = 0.008 // Extra 0.8% per additional supplier (more options = better deals)
const TIME_SAVING_PERCENT = 0.65 // 65% reduction in manual ordering time
const HOURLY_COST = 18 // Avg hourly cost of store staff in Ireland
const INVOICE_ERROR_RATE = 0.015 // 1.5% of order value typically lost to invoice errors
const WEEKS_PER_YEAR = 52

// Procurement savings: better prices through automated comparison
const procurementSavings = computed(() => {
  const annualSpend = stores.value * weeklyOrder.value * WEEKS_PER_YEAR
  const savingRate = PROCUREMENT_SAVING_RATE + (Math.max(0, suppliers.value - 1) * SUPPLIER_BONUS)
  return Math.round(annualSpend * savingRate)
})

// Time savings: hours freed up, valued at hourly cost
const timeSavedHoursPerYear = computed(() => {
  return Math.round(stores.value * manualHours.value * TIME_SAVING_PERCENT * WEEKS_PER_YEAR)
})

const timeSavingsValue = computed(() => {
  return Math.round(timeSavedHoursPerYear.value * HOURLY_COST)
})

// Invoice error recovery
const invoiceErrorSavings = computed(() => {
  const annualSpend = stores.value * weeklyOrder.value * WEEKS_PER_YEAR
  return Math.round(annualSpend * INVOICE_ERROR_RATE)
})

// Totals
const totalSavings = computed(() => {
  return procurementSavings.value + timeSavingsValue.value + invoiceErrorSavings.value
})

const monthlySavings = computed(() => {
  return Math.round(totalSavings.value / 12)
})
</script>
