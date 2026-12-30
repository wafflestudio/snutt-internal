<script lang="ts">
  import logo from '../../../assets/logo.png';

  /** 입력한 내용이 앱에서 어떻게 보일지. 푸시를 끄면 앱의 알림 목록에만 남는다. */
  export let title: string;
  export let body: string;
  export let push: boolean;
</script>

<section aria-label="미리보기">
  <h2>휴대폰 알림</h2>
  <div class="lock" class:off={!push}>
    {#if push}
      <div class="banner">
        <img src={logo} alt="" width="36" height="36" />
        <div class="text">
          <p class="title" class:empty={!title}>{title || '제목'}</p>
          <p class="body" class:empty={!body}>{body || '본문'}</p>
        </div>
        <span>지금</span>
      </div>
    {:else}
      <p class="none">휴대폰 알림은 울리지 않습니다</p>
    {/if}
  </div>

  <h2>앱 알림 목록</h2>
  <div class="inbox">
    <p class="title" class:empty={!title}>{title || '제목'}</p>
    <p class="body" class:empty={!body}>{body || '본문'}</p>
  </div>
</section>

<style>
  section {
    position: sticky;
    top: 0;
  }

  h2 {
    margin-bottom: 6px;
    font-size: var(--text-sm);
    font-weight: var(--weight-regular);
    color: var(--color-text-muted);
  }

  .lock {
    display: flex;
    align-items: center;
    min-height: 132px;
    margin-bottom: var(--space-5);
    padding: var(--space-4) var(--space-3);
    border-radius: var(--radius-dialog);
    background: #1ca6a0; /* SNUTT dark-mint: 배경 화면 자리 */
    transition: background-color 0.2s;
  }

  .lock.off {
    background: var(--color-bg-subtle);
  }

  .none {
    width: 100%;
    text-align: center;
    color: var(--color-text-muted);
  }

  .banner {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 10px;
    align-items: center;
    width: 100%;
    padding: var(--space-3);
    border-radius: 18px;
    background: #f7f7f7;
    color: #1c1c1e;
  }

  .banner img {
    padding: 6px;
    border-radius: 8px;
    background: #ffffff;
  }

  .banner span {
    align-self: start;
    font-size: var(--text-xs);
    color: #6b6a70;
  }

  .banner .empty {
    color: #6b6a70;
  }

  .inbox {
    padding: var(--space-4);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-dialog);
  }

  .title {
    font-weight: var(--weight-semibold);
    overflow-wrap: anywhere;
  }

  .body {
    font-size: var(--text-sm);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .banner .body {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    line-clamp: 4;
    overflow: hidden;
  }

  .inbox .empty {
    color: var(--color-text-muted);
  }
</style>
