<script setup lang="ts">
import { ref, computed } from 'vue'

const ip = ref('192.168.1.0')
const prefix = ref(24)

function isValidIp(value: string): boolean {
  const parts = value.trim().split('.')
  if (parts.length !== 4) return false
  return parts.every((p) => {
    if (!/^\d+$/.test(p)) return false
    const n = Number(p)
    return n >= 0 && n <= 255
  })
}

function ipToInt(value: string): number {
  return value
    .split('.')
    .reduce((acc, oct) => (acc << 8) + Number(oct), 0) >>> 0
}

function intToIp(n: number): string {
  return [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.')
}

const valid = computed(() => isValidIp(ip.value) && prefix.value >= 0 && prefix.value <= 32)

const result = computed(() => {
  if (!valid.value) return null
  const mask = prefix.value === 0 ? 0 : (0xffffffff << (32 - prefix.value)) >>> 0
  const ipInt = ipToInt(ip.value)
  const network = (ipInt & mask) >>> 0
  const broadcast = (network | (~mask >>> 0)) >>> 0
  const totalHosts = prefix.value >= 31 ? 0 : 2 ** (32 - prefix.value) - 2
  const firstHost = totalHosts > 0 ? network + 1 : network
  const lastHost = totalHosts > 0 ? broadcast - 1 : broadcast

  return {
    mask: intToIp(mask),
    network: intToIp(network),
    broadcast: intToIp(broadcast),
    firstHost: intToIp(firstHost),
    lastHost: intToIp(lastHost),
    totalHosts: totalHosts.toLocaleString('id-ID'),
    wildcard: intToIp(~mask >>> 0),
  }
})
</script>

<template>
  <div class="nl-subnet">
    <div class="nl-subnet__head">
      <span class="nl-subnet__badge">Alat</span>
      <strong>Kalkulator Subnet</strong>
    </div>

    <div class="nl-subnet__inputs">
      <label>
        Alamat IP
        <input v-model="ip" type="text" placeholder="192.168.1.0" />
      </label>
      <label>
        Prefix (/CIDR)
        <input v-model.number="prefix" type="number" min="0" max="32" />
      </label>
    </div>

    <p v-if="!valid" class="nl-subnet__err">
      Masukkan alamat IPv4 yang valid dan prefix 0–32.
    </p>

    <table v-else class="nl-subnet__table">
      <tbody>
        <tr><th>Subnet Mask</th><td>{{ result?.mask }}</td></tr>
        <tr><th>Wildcard Mask</th><td>{{ result?.wildcard }}</td></tr>
        <tr><th>Alamat Network</th><td>{{ result?.network }}</td></tr>
        <tr><th>Alamat Broadcast</th><td>{{ result?.broadcast }}</td></tr>
        <tr><th>Host Pertama</th><td>{{ result?.firstHost }}</td></tr>
        <tr><th>Host Terakhir</th><td>{{ result?.lastHost }}</td></tr>
        <tr><th>Jumlah Host Usable</th><td>{{ result?.totalHosts }}</td></tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.nl-subnet {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  margin: 2rem 0;
  background: var(--vp-c-bg-soft);
}
.nl-subnet__head {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1rem;
  font-size: 1.05rem;
}
.nl-subnet__badge {
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.15rem 0.5rem;
  border-radius: 6px;
}
.nl-subnet__inputs {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.nl-subnet__inputs label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.nl-subnet__inputs input {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0.45rem 0.7rem;
  font-family: var(--vp-font-family-mono);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.nl-subnet__inputs input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}
.nl-subnet__err {
  color: #dc2626;
  font-size: 0.9rem;
}
.nl-subnet__table {
  width: 100%;
  border-collapse: collapse;
}
.nl-subnet__table th,
.nl-subnet__table td {
  text-align: left;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}
.nl-subnet__table th {
  color: var(--vp-c-text-2);
  font-weight: 600;
  width: 45%;
}
.nl-subnet__table td {
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
