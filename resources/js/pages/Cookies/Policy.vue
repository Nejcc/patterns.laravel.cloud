<template>
  <WelcomeLayout>
    <Head title="Cookie Policy" />
    
    <div class="min-h-screen bg-slate-50 dark:bg-slate-900">
      <!-- Header -->
      <div class="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div class="text-center">
            <h1 class="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Cookie Policy
            </h1>
            <p class="text-xl text-slate-600 dark:text-slate-400">
              Learn how we use cookies to enhance your experience
            </p>
            <p class="text-sm text-slate-500 dark:text-slate-500 mt-2">
              Last updated: {{ new Date().toLocaleDateString() }}
            </p>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="prose prose-slate dark:prose-invert max-w-none">
          
          <!-- Introduction -->
          <section class="mb-12">
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              What are Cookies?
            </h2>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              Cookies are small text files that are placed on your computer or mobile device when you visit our website. 
              They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
            </p>
          </section>

          <!-- Types of Cookies -->
          <section class="mb-12">
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Types of Cookies We Use
            </h2>
            
            <div class="grid gap-6">
              <!-- Necessary Cookies -->
              <div class="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
                <div class="flex items-center mb-3">
                  <div class="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-3">
                    <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Necessary Cookies</h3>
                </div>
                <p class="text-slate-600 dark:text-slate-400 mb-3">
                  These cookies are essential for the website to function properly. They enable basic functions like page navigation, 
                  access to secure areas, and remembering your cookie preferences.
                </p>
                <div class="text-sm text-slate-500 dark:text-slate-500">
                  <strong>Examples:</strong> Authentication tokens, security settings, language preferences
                </div>
              </div>

              <!-- Analytics Cookies -->
              <div class="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
                <div class="flex items-center mb-3">
                  <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-3">
                    <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                  </div>
                  <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Analytics Cookies</h3>
                </div>
                <p class="text-slate-600 dark:text-slate-400 mb-3">
                  These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
                </p>
                <div class="text-sm text-slate-500 dark:text-slate-500">
                  <strong>Examples:</strong> Google Analytics, page views, user behavior tracking
                </div>
              </div>

              <!-- Functional Cookies -->
              <div class="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
                <div class="flex items-center mb-3">
                  <div class="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mr-3">
                    <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Functional Cookies</h3>
                </div>
                <p class="text-slate-600 dark:text-slate-400 mb-3">
                  These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.
                </p>
                <div class="text-sm text-slate-500 dark:text-slate-500">
                  <strong>Examples:</strong> Theme preferences, language settings, user interface customizations
                </div>
              </div>

              <!-- Marketing Cookies -->
              <div class="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
                <div class="flex items-center mb-3">
                  <div class="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mr-3">
                    <svg class="w-5 h-5 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path>
                    </svg>
                  </div>
                  <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Marketing Cookies</h3>
                </div>
                <p class="text-slate-600 dark:text-slate-400 mb-3">
                  These cookies are used to track visitors across websites to display relevant and engaging advertisements.
                </p>
                <div class="text-sm text-slate-500 dark:text-slate-500">
                  <strong>Examples:</strong> Social media tracking, advertising networks, remarketing pixels
                </div>
              </div>
            </div>
          </section>

          <!-- Managing Cookies -->
          <section class="mb-12">
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Managing Your Cookie Preferences
            </h2>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              You can control and manage cookies in several ways. Please note that removing or blocking cookies can 
              impact your user experience and parts of our website may no longer be fully accessible.
            </p>
            
            <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
              <h3 class="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
                Cookie Settings
              </h3>
              <p class="text-blue-800 dark:text-blue-200 mb-4">
                You can change your cookie preferences at any time by clicking the "Cookie Settings" button in our cookie banner.
              </p>
              <Button variant="primary" @click="openCookieSettings">
                Open Cookie Settings
              </Button>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div class="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
                <h3 class="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                  Browser Settings
                </h3>
                <p class="text-slate-600 dark:text-slate-400 mb-4">
                  Most web browsers allow you to control cookies through their settings preferences.
                </p>
                <ul class="text-sm text-slate-500 dark:text-slate-500 space-y-1">
                  <li>• Chrome: Settings → Privacy and security → Cookies</li>
                  <li>• Firefox: Options → Privacy & Security → Cookies</li>
                  <li>• Safari: Preferences → Privacy → Cookies</li>
                  <li>• Edge: Settings → Cookies and site permissions</li>
                </ul>
              </div>

              <div class="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6">
                <h3 class="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                  Third-Party Tools
                </h3>
                <p class="text-slate-600 dark:text-slate-400 mb-4">
                  You can also opt out of certain third-party cookies through their respective opt-out pages.
                </p>
                <ul class="text-sm text-slate-500 dark:text-slate-500 space-y-1">
                  <li>• Google Analytics: Google Analytics Opt-out</li>
                  <li>• Facebook: Facebook Ad Preferences</li>
                  <li>• Twitter: Twitter Personalization</li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Contact -->
          <section class="mb-12">
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Contact Us
            </h2>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              If you have any questions about our use of cookies or this Cookie Policy, please contact us:
            </p>
            <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-6">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 class="font-semibold text-slate-900 dark:text-white mb-2">Email</h3>
                  <p class="text-slate-600 dark:text-slate-400">privacy@designpatterns.com</p>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 dark:text-white mb-2">Response Time</h3>
                  <p class="text-slate-600 dark:text-slate-400">We'll respond within 48 hours</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Updates -->
          <section>
            <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Updates to This Policy
            </h2>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
              We may update this Cookie Policy from time to time to reflect changes in our practices or for other 
              operational, legal, or regulatory reasons. We will notify you of any material changes by posting the 
              new Cookie Policy on this page and updating the "Last updated" date.
            </p>
          </section>
        </div>
      </div>
    </div>
  </WelcomeLayout>
</template>

<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3'
import WelcomeLayout from '@/layouts/WelcomeLayout.vue'
import Button from '@/components/Button.vue'

const openCookieSettings = () => {
  // Clear existing consent to show cookie popup again
  localStorage.removeItem('design-patterns-cookie-consent')
  localStorage.removeItem('design-patterns-cookie-preferences')
  sessionStorage.removeItem('design-patterns-session-consent')
  sessionStorage.removeItem('design-patterns-session-id')
  // Reload page to show cookie popup
  window.location.reload()
}
</script>
