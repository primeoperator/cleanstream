import {supabase,$,getQuery,escapeHtml,initials,money,pageShell,siteUrl} from "./app.js";

pageShell();
const slug=getQuery("slug");
const host=$("creatorContent");

if(!slug){
  host.innerHTML='<div class="empty">Не указан профиль стримера.</div>';
}else{
  const {data,error}=await supabase.from("creators").select("id,slug,display_name,description,monthly_price_cents,currency,status,twitch_channel").eq("slug",slug).eq("status","published").maybeSingle();
  if(error||!data){
    host.innerHTML='<div class="empty">Профиль не найден или ещё не опубликован.</div>';
  }else{
    host.innerHTML=`
      <section class="creator-profile-head">
        <div class="eyebrow">CLEANSTREAM CREATOR</div>
        <div class="creator-identity">
          <span class="avatar avatar--large">${escapeHtml(initials(data.display_name))}</span>
          <div class="creator-identity-copy"><h1>${escapeHtml(data.display_name)}</h1><span class="tiny muted">cleanstream / ${escapeHtml(data.slug)}</span></div>
        </div>
        <p class="creator-profile-description">${escapeHtml(data.description||"Стример CleanStream")}</p>
      </section>
      <div class="creator-profile-grid">
        <section class="panel creator-feature-panel">
          <div class="eyebrow">THE CHANNEL</div><h2>Смотри чистый эфир</h2>
          <p class="muted">Отдельный видеопоток автора и чат в одном пространстве.</p>
          <a class="button-link" href="${siteUrl("watch/?slug="+encodeURIComponent(data.slug))}"><span class="button primary">Перейти к трансляции</span></a>
        </section>
        <section class="panel membership-panel">
          <div class="eyebrow">CREATOR MEMBERSHIP</div><div class="membership-price">${money(data.monthly_price_cents,data.currency)}</div>
          <p class="muted tiny">Ориентир стоимости в месяц</p>
          <button type="button" disabled>Подписка скоро</button>
          <p class="hint">Платежи и доступ по подписке ещё не подключены.</p>
        </section>
      </div>
      ${data.twitch_channel?`<div class="creator-external-link"><span class="muted tiny">АВТОР НА TWITCH</span><a class="link" href="https://twitch.tv/${encodeURIComponent(data.twitch_channel)}" target="_blank" rel="noopener">twitch.tv/${escapeHtml(data.twitch_channel)}</a></div>`:""}
    `;
  }
}
