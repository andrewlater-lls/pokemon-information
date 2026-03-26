<script setup lang="ts">
    defineProps({
        data: {
            type: Object,
            required: true
        }
    })

</script>

<template>
    <div class="stat-table">
      <table>
        <caption>Base Stats</caption>
        <thead>
          <tr>
            <th>hp</th>
            <th>attack</th>
            <th>defense</th>
            <th>special-attack</th>
            <th>special-defense</th>
            <th>speed</th>
          </tr>
        </thead>
        <tbody> 
            <tr>
                <td>{{ data.stats[0].base_stat }}</td>
                <td>{{ data.stats[1].base_stat }}</td>
                <td>{{ data.stats[2].base_stat }}</td>
                <td>{{ data.stats[3].base_stat }}</td>
                <td>{{ data.stats[4].base_stat }}</td>
                <td>{{ data.stats[5].base_stat }}</td>
            </tr>
        </tbody>

  

      </table>
    </div>
</template>

<style>
table, th, td {
  border: 1px solid black;
  border-collapse: collapse;
}
td, th{
    padding: 5px
}
</style> 