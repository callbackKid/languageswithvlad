declare module 'virtual:tutorial-messages-*' {
  type Message = import('@/shared/i18n').Message;
  type TutorialKey = import('../i18n/tutorial').TutorialKey;

  const messages: Record<TutorialKey, Message>;
  export default messages;
}
