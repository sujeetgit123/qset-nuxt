<script setup lang="ts">
import type { HTTPRes, LoginData } from '~/types/api'

/**
 * Login page — migrated from user/login (Angular reactive form).
 * File path = route: app/pages/user/login.vue -> /user/login
 * (no routing module needed — Nuxt routing is file-based).
 *
 * Angular's FormBuilder/Validators are replaced by a plain reactive()
 * object + computed validation, submitted with @submit.prevent.
 */
definePageMeta({
  middleware: 'guest',
})

useHead({ title: 'Login' })

const { $api } = useNuxtApp()
const { setSession, homeRoute } = useAuth()
const { display: alert } = useAlert()
const { display: loader } = useLoader()

const PASSWORD_MAX_LENGTH = 72
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const form = reactive({
  email: '',
  password: '',
})

const isSubmitted = ref(false)
const showPassword = ref(false)

// Validation as computed state (Angular: Validators.required / email / maxLength)
const errors = computed(() => ({
  email: !form.email
    ? 'Email is required'
    : !EMAIL_REGEX.test(form.email)
      ? 'Email must be a valid email address'
      : null,
  password: !form.password
    ? 'Password is required'
    : form.password.length > PASSWORD_MAX_LENGTH
      ? `Passwords cannot exceed ${PASSWORD_MAX_LENGTH} characters.`
      : null,
}))

const isInvalid = computed(() => !!errors.value.email || !!errors.value.password)

const onSubmit = async () => {
  isSubmitted.value = true
  if (isInvalid.value) return

  loader(true)
  try {
    // POST /api/User/login on the .NET backend
    const response = await $api<HTTPRes<LoginData>>('User/login', {
      method: 'POST',
      body: { email: form.email, password: form.password },
    })

    if (response.success) {
      alert(response.message)
      setSession(response.data.token, response.data.User)
      await navigateTo(homeRoute.value)
    }
    else {
      alert(response.message)
    }
  }
  catch {
    alert('Some error occured during processing request.')
  }
  finally {
    loader(false)
  }
}
</script>

<template>
  <div class="flex flex-1 items-center justify-center px-4 py-10">
    <div class="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-lg md:grid-cols-2">
      <!-- left column: welcome panel (image panel in the Angular app) -->
      <section class="hidden flex-col justify-center gap-4 bg-themis-blue p-10 text-white md:flex">
        <h1 class="text-3xl font-extrabold">Welcome back!</h1>
        <p class="text-white/80">
          QSet (Themis) — bar-exam prep platform. This login page was migrated
          from Angular to Nuxt&nbsp;4 + Tailwind CSS.
        </p>
      </section>

      <!-- right column: the form -->
      <section class="p-8 md:p-10">
        <p class="mb-1 text-center text-xl font-extrabold tracking-wide text-themis-blue">
          Themis<span class="text-themis-orange">QSet</span>
        </p>
        <h2 class="mb-6 text-center text-2xl font-semibold">Login</h2>

        <form novalidate @submit.prevent="onSubmit">
          <div class="mb-4">
            <label for="email" class="label-text">Email</label>
            <input
              id="email"
              v-model.trim="form.email"
              type="email"
              class="custom-input"
              :class="{ 'is-invalid': isSubmitted && errors.email }"
              placeholder="Enter email address..."
              autocomplete="email"
            >
            <p v-if="isSubmitted && errors.email" class="invalid-feedback">
              {{ errors.email }}
            </p>
          </div>

          <div class="mb-6">
            <label for="password" class="label-text">Password</label>
            <div class="relative">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                class="custom-input pr-10"
                :class="{ 'is-invalid': isSubmitted && errors.password }"
                placeholder="Enter password"
                autocomplete="current-password"
              >
              <!-- Angular's MainService.showPassword() toggled CSS classes on the
                   DOM; in Vue it's just a ref flipping the bound input type. -->
              <button
                type="button"
                class="absolute inset-y-0 right-2 text-sm text-gray-500 hover:text-gray-800"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? '🙈' : '👁' }}
              </button>
            </div>
            <p v-if="isSubmitted && errors.password" class="invalid-feedback">
              {{ errors.password }}
            </p>
          </div>

          <button type="submit" class="btn-orange w-full">Login</button>
        </form>

        <p class="mt-6 text-center text-sm text-gray-500">
          New to ThemisBar? Signup was not migrated in this learning project.
        </p>
      </section>
    </div>
  </div>
</template>
