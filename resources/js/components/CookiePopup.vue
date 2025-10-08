<template>
  <div
    v-if="!cookieConsent"
    class="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 shadow-lg"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <!-- Cookie Message -->
        <div class="flex-1">
          <div class="flex items-center space-x-3 mb-2">
            <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
              We use cookies
            </h3>
          </div>
          <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
            By clicking "Accept All", you consent to our use of cookies. 
            <Link :href="cookiesPolicy().url" class="text-blue-600 dark:text-blue-400 hover:underline">
              Learn more
            </Link>
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button
            @click="declineCookies"
            class="w-full sm:w-auto px-4 py-2 text-sm border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-red-500 dark:hover:border-red-400 hover:text-red-600 dark:hover:text-red-400 font-semibold transition-all duration-300 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            Decline
          </button>
          <button
            @click="openSettings"
            class="w-full sm:w-auto px-4 py-2 text-sm border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-all duration-300 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20"
          >
            Customize
          </button>
          <button
            @click="acceptAllCookies"
            class="w-full sm:w-auto px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all duration-300 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
    
    <!-- Cookie Settings Modal -->
    <CookieSettingsModal
      :is-open="showSettings"
      @close="closeSettings"
      @save="handleSettingsSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Link } from '@inertiajs/vue3'
import { policy as cookiesPolicy } from '@/routes/cookies'
import CookieSettingsModal from '@/components/CookieSettingsModal.vue'

const cookieConsent = ref(false)
const showSettings = ref(false)

// Generate unique session ID for this browser session
const getSessionId = () => {
  let sessionId = sessionStorage.getItem('design-patterns-session-id')
  if (!sessionId) {
    sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    sessionStorage.setItem('design-patterns-session-id', sessionId)
  }
  return sessionId
}

// Check if user has given consent for this specific domain and session
const hasConsentForSession = () => {
  const sessionId = getSessionId()
  const domainConsent = localStorage.getItem('design-patterns-cookie-consent')
  const sessionConsent = sessionStorage.getItem('design-patterns-session-consent')
  
  // Check both domain-wide consent and session-specific consent
  return domainConsent === 'accepted' || sessionConsent === sessionId
}

onMounted(() => {
  // Check if user has already given consent for this session
  if (hasConsentForSession()) {
    cookieConsent.value = true
  }
})

const acceptAllCookies = () => {
  const sessionId = getSessionId()
  
  // Store consent for this domain (persistent across sessions)
  localStorage.setItem('design-patterns-cookie-consent', 'accepted')
  localStorage.setItem('design-patterns-cookie-preferences', JSON.stringify({
    necessary: true,
    analytics: true,
    marketing: true,
    functional: true,
    sessionId: sessionId,
    timestamp: new Date().toISOString()
  }))
  
  // Store session-specific consent
  sessionStorage.setItem('design-patterns-session-consent', sessionId)
  
  cookieConsent.value = true
}

const declineCookies = () => {
  const sessionId = getSessionId()
  
  // Store consent for this domain (persistent across sessions)
  localStorage.setItem('design-patterns-cookie-consent', 'declined')
  localStorage.setItem('design-patterns-cookie-preferences', JSON.stringify({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
    sessionId: sessionId,
    timestamp: new Date().toISOString()
  }))
  
  // Store session-specific consent
  sessionStorage.setItem('design-patterns-session-consent', sessionId)
  
  cookieConsent.value = true
}

const openSettings = () => {
  showSettings.value = true
}

const closeSettings = () => {
  showSettings.value = false
}

const handleSettingsSave = (preferences: any) => {
  // The preferences are already saved in the modal
  cookieConsent.value = true
  showSettings.value = false
}
</script>
