<!-- The five steps light up as the lit block passes each gate: see scene/blocks.js -->
<template>
  <section id="run" data-shape>
    <div>
      <div class="top">
        <h2>Press one button.<br>I build everything after it.</h2>
        <button class="b" id="send" type="button">Press it</button>
      </div>
      <ol class="stages">
        <li class="on">
          <h3>Sign-in</h3>
          <p>Knows who is asking.</p>
        </li>
        <li class="on">
          <h3>Permissions</h3>
          <p>Checks what they’re allowed to do.</p>
        </li>
        <li class="on">
          <h3>Payment</h3>
          <p>Takes the money through Stripe.</p>
        </li>
        <li class="on">
          <h3>Records</h3>
          <p>Saves every part, or none of it.</p>
        </li>
        <li class="on">
          <h3>Live update</h3>
          <p>Everyone involved sees it right away.</p>
        </li>
      </ol>
    </div>
  </section>
</template>
