<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    @click="closeModal"
  >
    <!-- Backdrop -->
    <div class="fixed inset-0 bg-black/50 backdrop-blur-sm"></div>
    
    <!-- Modal -->
    <div class="relative min-h-screen flex items-center justify-center p-4">
      <div
        class="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
        @click.stop
      >
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
          <div>
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
              Cookie Settings
            </h2>
            <p class="text-slate-600 dark:text-slate-400 mt-1">
              Manage your cookie preferences
            </p>
          </div>
          <button
            @click="closeModal"
            class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <svg class="w-5 h-5 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Content -->
        <div class="p-6 overflow-y-auto max-h-[calc(90vh-200px)] custom-scrollbar">
          <!-- Introduction -->
          <div class="mb-8">
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
              We use cookies to enhance your experience, analyze site traffic, and personalize content. 
              You can choose which types of cookies to allow. Please note that disabling certain cookies 
              may affect the functionality of our website.
            </p>
          </div>

          <!-- Cookie Categories -->
          <div class="space-y-6">
            <!-- Necessary Cookies -->
            <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-6">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                      Necessary Cookies
                    </h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                      Always active
                    </p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="text-sm text-slate-500 dark:text-slate-500">Required</span>
                  <div class="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1">
                    <div class="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                These cookies are essential for the website to function properly. They enable basic functions 
                like page navigation, access to secure areas, and remembering your cookie preferences. 
                They cannot be disabled.
              </p>
              <div class="mt-3 text-xs text-slate-500 dark:text-slate-500">
                <strong>Examples:</strong> Authentication tokens, security settings, language preferences, cookie consent
              </div>
            </div>

            <!-- Analytics Cookies -->
            <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-6">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                      Analytics Cookies
                    </h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                      Help us understand how you use our website
                    </p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input
                      v-model="preferences.analytics"
                      type="checkbox"
                      class="sr-only peer"
                    >
                    <div class="w-12 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
              <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                These cookies help us understand how visitors interact with our website by collecting 
                and reporting information anonymously. This helps us improve our website's performance.
              </p>
              <div class="mt-3 text-xs text-slate-500 dark:text-slate-500">
                <strong>Examples:</strong> Google Analytics, page views, user behavior tracking, performance metrics
              </div>
            </div>

            <!-- Functional Cookies -->
            <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-6">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                      Functional Cookies
                    </h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                      Remember your preferences and settings
                    </p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input
                      v-model="preferences.functional"
                      type="checkbox"
                      class="sr-only peer"
                    >
                    <div class="w-12 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                  </label>
                </div>
              </div>
              <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                These cookies enable enhanced functionality and personalization, such as remembering 
                your preferences, settings, and providing a more personalized experience.
              </p>
              <div class="mt-3 text-xs text-slate-500 dark:text-slate-500">
                <strong>Examples:</strong> Theme preferences, language settings, user interface customizations, form data
              </div>
            </div>

            <!-- Marketing Cookies -->
            <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-6">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                      Marketing Cookies
                    </h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                      Used to deliver relevant advertisements
                    </p>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input
                      v-model="preferences.marketing"
                      type="checkbox"
                      class="sr-only peer"
                    >
                    <div class="w-12 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 dark:peer-focus:ring-orange-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-orange-600"></div>
                  </label>
                </div>
              </div>
              <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                These cookies are used to track visitors across websites to display relevant and 
                engaging advertisements. They help us measure the effectiveness of our marketing campaigns.
              </p>
              <div class="mt-3 text-xs text-slate-500 dark:text-slate-500">
                <strong>Examples:</strong> Social media tracking, advertising networks, remarketing pixels, conversion tracking
              </div>
            </div>
          </div>

          <!-- Data Rights -->
          <div class="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
              Your Data Rights (GDPR)
            </h3>
            <div class="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 class="font-medium text-blue-800 dark:text-blue-200 mb-2">Right to Access</h4>
                <p class="text-blue-700 dark:text-blue-300">Request a copy of your personal data</p>
              </div>
              <div>
                <h4 class="font-medium text-blue-800 dark:text-blue-200 mb-2">Right to Rectification</h4>
                <p class="text-blue-700 dark:text-blue-300">Correct inaccurate personal data</p>
              </div>
              <div>
                <h4 class="font-medium text-blue-800 dark:text-blue-200 mb-2">Right to Erasure</h4>
                <p class="text-blue-700 dark:text-blue-300">Request deletion of your data</p>
              </div>
              <div>
                <h4 class="font-medium text-blue-800 dark:text-blue-200 mb-2">Right to Portability</h4>
                <p class="text-blue-700 dark:text-blue-300">Export your data in a machine-readable format</p>
              </div>
            </div>
            <div class="mt-4">
              <button
                @click="requestDataExport"
                class="px-4 py-2 text-sm border-2 border-blue-300 dark:border-blue-600 text-blue-700 dark:text-blue-300 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-all duration-300 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                Request Data Export
              </button>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="flex items-center justify-between p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
          <div class="flex space-x-4">
            <button
              @click="rejectAll"
              class="px-4 py-2 text-sm border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-red-500 dark:hover:border-red-400 hover:text-red-600 dark:hover:text-red-400 font-semibold transition-all duration-300 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              Reject All
            </button>
            <button
              @click="acceptAll"
              class="px-4 py-2 text-sm border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-green-500 dark:hover:border-green-400 hover:text-green-600 dark:hover:text-green-400 font-semibold transition-all duration-300 rounded-xl hover:bg-green-50 dark:hover:bg-green-900/20"
            >
              Accept All
            </button>
          </div>
          <div class="flex space-x-3">
            <button
              @click="closeModal"
              class="px-4 py-2 text-sm border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-slate-500 dark:hover:border-slate-400 hover:text-slate-600 dark:hover:text-slate-400 font-semibold transition-all duration-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              @click="savePreferences"
              class="px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all duration-300 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
  save: [preferences: any]
}>()

const preferences = reactive({
  necessary: true, // Always true, cannot be disabled
  analytics: false,
  functional: false,
  marketing: false
})

onMounted(() => {
  loadPreferences()
})

const loadPreferences = () => {
  const stored = localStorage.getItem('design-patterns-cookie-preferences')
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      preferences.analytics = parsed.analytics || false
      preferences.functional = parsed.functional || false
      preferences.marketing = parsed.marketing || false
    } catch (e) {
      console.error('Error loading cookie preferences:', e)
    }
  }
}

const closeModal = () => {
  emit('close')
}

const acceptAll = () => {
  preferences.analytics = true
  preferences.functional = true
  preferences.marketing = true
  savePreferences()
}

const rejectAll = () => {
  preferences.analytics = false
  preferences.functional = false
  preferences.marketing = false
  savePreferences()
}

const savePreferences = () => {
  const sessionId = getSessionId()
  const consentData = {
    necessary: true,
    analytics: preferences.analytics,
    functional: preferences.functional,
    marketing: preferences.marketing,
    sessionId: sessionId,
    timestamp: new Date().toISOString(),
    gdprCompliant: true
  }
  
  localStorage.setItem('design-patterns-cookie-consent', 'customized')
  localStorage.setItem('design-patterns-cookie-preferences', JSON.stringify(consentData))
  sessionStorage.setItem('design-patterns-session-consent', sessionId)
  
  emit('save', consentData)
  closeModal()
}

const requestDataExport = () => {
  // In a real application, this would trigger a backend process
  alert('Data export request has been submitted. You will receive an email with your data within 30 days.')
}

const getSessionId = () => {
  let sessionId = sessionStorage.getItem('design-patterns-session-id')
  if (!sessionId) {
    sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    sessionStorage.setItem('design-patterns-session-id', sessionId)
  }
  return sessionId
}
</script>

<style scoped>
/* Custom Scrollbar Styles */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
  transition: background 0.2s ease;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Dark mode scrollbar */
.dark .custom-scrollbar::-webkit-scrollbar-track {
  background: #1e293b;
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background: #475569;
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

/* Firefox scrollbar */
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 #f1f5f9;
}

.dark .custom-scrollbar {
  scrollbar-color: #475569 #1e293b;
}
</style>
