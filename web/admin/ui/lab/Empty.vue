<script setup>
defineProps({ title: String, error: Boolean });
</script>
<template>
  <div class="lab-result" :role="error ? 'alert' : 'status'">
    <slot name="icon"
      ><svg
        aria-hidden="true"
        width="100"
        height="76"
        viewBox="0 0 100 76"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
      >
        <ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)" />
        <g stroke="var(--primary-text)">
          <path
            d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z"
            fill="var(--primary-soft)"
          />
          <rect
            x="30"
            y="12"
            width="37"
            height="41"
            rx="4"
            fill="var(--bg)"
            transform="rotate(-7 49 32)"
          />
          <path d="m38 23 19-2m-18 9 12-1" opacity=".6" />
          <path
            d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z"
            fill="var(--primary-soft)"
          />
        </g>
        <path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)" />
        <g
          :stroke="error ? 'var(--danger-text)' : 'var(--primary-text)'"
          stroke-width="3"
        >
          <circle cx="69" cy="46" r="13" fill="var(--bg)" />
          <path v-if="error" d="M69 40v7m0 5h.1" />
          <path v-else d="m79 56 10 10" />
        </g></svg
    ></slot>
    <strong>{{ title }}</strong>
    <slot />
  </div>
</template>
