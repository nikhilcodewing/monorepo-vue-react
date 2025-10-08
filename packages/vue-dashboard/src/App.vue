<script setup lang="ts">
function loadReactBuilder() {
  const script = document.createElement("script");
  script.src = "/react-builder/page-builder.umd.js"; // built React bundle path
  script.onload = () => {
    // @ts-ignore
    PageBuilder.render({
      containerId: "page-builder",
    });
  };
  document.body.appendChild(script);

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "/react-builder/page-builder.css";
  document.head.appendChild(link);
}
loadReactBuilder();
</script>

<template>
  <div>
    Vue Dashboard
    <div id="page-builder"></div>
  </div>
</template>
