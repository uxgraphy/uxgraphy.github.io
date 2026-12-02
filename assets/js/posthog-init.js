/* PostHog analytics (runs alongside GA + Clarity).
   To activate: replace POSTHOG_KEY with your project API key (phc_...) from
   PostHog > Project settings. Project keys are public by design. */
(function () {
  var POSTHOG_KEY = 'phc_kZbwrz6ggENfCDS4KyzumJyAUCnqKZBsJJTSSr3qHZ9Y';
  if (!POSTHOG_KEY || POSTHOG_KEY.indexOf('REPLACE_ME') !== -1) return;
  // Skip local dev traffic
  if (/^(localhost|127\.0\.0\.1|\[::1\]|.*\.local)$/.test(location.hostname)) return;

  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey canRenderSurveyAsync identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  posthog.init(POSTHOG_KEY, {
    api_host: 'https://us.i.posthog.com',
    defaults: '2025-05-24',
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: true,
    capture_heatmaps: true,
    capture_dead_clicks: true,
    capture_exceptions: true,
    disable_session_recording: false
  });

  // Custom events: add data-ph-event="name" on any element to track clicks.
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-ph-event]');
    if (el) posthog.capture(el.getAttribute('data-ph-event'), { href: el.getAttribute('href') || null });
  });
  // Case study CTA clicks
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.cs-cta, a.cs-thumb-link');
    if (a) posthog.capture('case_study_opened', { href: a.getAttribute('href') });
  });
})();
