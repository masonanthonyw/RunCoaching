DC.define("checkout", function (DCLogic) {
var SITE_CONFIG = window.SITE_CONFIG || {};
class Component extends DCLogic {
renderVals() {
const p = this.props;
const agreed = !!(this.state && this.state.agreed);
const list = (p.features ?? 'Everything in Full Coaching|Weekly video call (once per week)|24/7 Discord access (reply times vary)|Direct access to Mason on WhatsApp|Run form and gear feedback').split('|');
return {
planName: p.planName ?? '1:1 Premium',
price: p.price ?? '$89.99',
intro: p.intro ?? 'The personalized 1-1 coaching costs $89.99 per month (USD).',
paymentLink: p.paymentLink ?? '#payment-link',
features: list.map((t) => ({ text: t })),
agreed: agreed,
notAgreed: !agreed,
toggle: () => this.setState({ agreed: !agreed })
};
}
}
return Component;
});
