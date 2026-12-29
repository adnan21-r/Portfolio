<template>
  <section id="cases">
    <header>
      <h2>Three problems I solved</h2>
    </header>
    <div class="case">
      <div>
        <h3>A customer taps Pay twice. They should pay once.</h3><p>Phones lose signal, people tap again, and payment pages expire. In a store, each of those can become a double charge or a lost order. I built card checkout for a Saudi store so that none of them do.</p>
        <ul>
          <li>
            Repeat taps and retries always lead back to the same order.
          </li>
          <li>
            The server confirms the amount and currency before an order counts as paid.
          </li>
          <li>
            If the payment page expires, the customer gets a fresh one and keeps the order.
          </li>
        </ul>
      </div>
      <PayDemo />
    </div>
    <div class="case">
      <div>
        <h3>An AI assistant that finishes the task</h3><p>On a fitness platform, members didn’t need another chatbot that only talks. I built an assistant that can use the product itself, through 26 actions I defined for it.</p>
        <ul>
          <li>
            It finds a gym, compares plans and requests the membership.
          </li>
          <li>
            Members, coaches, dietitians and gym owners each get only the actions they’re allowed.
          </li>
          <li>
            Usage limits keep the running cost under control.
          </li>
        </ul>
      </div>
      <div class="box chat">
        <p class="u">Find me a gym nearby with evening classes.</p><p>I found three. The closest is 1.2 km away and costs $45 a month.</p><p class="u">Request that one for me.</p><p>Done. The gym will confirm your membership.</p><small>Example conversation</small>
      </div>
    </div>
    <div class="case">
      <div>
        <h3>HR records that can’t be quietly changed</h3><p>Reviews and salaries affect people’s lives, so a manager shouldn’t be able to edit history. I built nearly all of the backend for this HR system.</p>
        <ul>
          <li>
            A signed-off review is locked. A correction becomes a new version, and the original stays.
          </li>
          <li>
            Each raise is added to the salary history, with the date it starts.
          </li>
          <li>
            If the connection drops, a document upload carries on from where it stopped.
          </li>
        </ul>
      </div>
      <div class="box seal">
        <ol>
          <li>
            <div>
              <b>Review, version 1</b><span>Signed off in March</span>
            </div>
            <i>Locked</i>
          </li>
          <li>
            <div>
              <b>Correction, version 2</b><span>Signed off in April</span>
            </div>
            <i>Locked</i>
          </li>
          <li>
            <div>
              <b>Version 1</b><span>Kept, and marked as replaced</span>
            </div>
            <i>Still there</i>
          </li>
        </ol>
        <small>Example record</small>
      </div>
    </div>
  </section>
</template>
