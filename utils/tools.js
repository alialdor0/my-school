// أدوات الامتحان: تُشترى بالجواهر وتُستهلك بالاستعمال كالأدوات الحقيقية.
export const TOOLS = [
  { id: 'pencil', emoji: '✏️', name: 'قلم رصاص', uses: 10, price: 8, desc: 'يفتح مسودة تكتب فيها أفكارك أو حساباتك. لا تُصحَّح.' },
  { id: 'eraser', emoji: '🧽', name: 'ممحاة', uses: 5, price: 12, desc: 'تمحو خياراً خاطئاً. في التدريب فقط.' },
  { id: 'marker', emoji: '🖍️', name: 'قلم فسفوري', uses: 5, price: 10, desc: 'يُظهر ما ينبغي الانتباه إليه في السؤال. في التدريب فقط.' },
  { id: 'hourglass', emoji: '⏳', name: 'ساعة رملية', uses: 2, price: 20, desc: 'تضيف دقيقتين في الاختبار الموقّت.' },
];
export const HEART_PRICE = 15;
export const STARTER_TOOLS = { pencil: 10, eraser: 3, marker: 3, hourglass: 1 };
export const toolsOf = (inv) => (inv && inv.tools) || STARTER_TOOLS;
export const spend = (tools, id) => ((tools[id] || 0) > 0 ? { ...tools, [id]: tools[id] - 1 } : tools);
export const addTool = (tools, tool) => ({ ...tools, [tool.id]: (tools[tool.id] || 0) + tool.uses });

// الخيار الذي تمحوه الممحاة: خاطئ لم يُمحَ بعد، ويبقى خياران على الأقل. null إن لم يبق ما يُمحى.
export function erasable(q, gone) {
  if (!q || (q.type !== 'mcq' && q.type !== 'def') || !Array.isArray(q.options)) return null;
  if (q.options.length - gone.length <= 2) return null;
  const i = q.options.findIndex((_, k) => k !== q.answer && !gone.includes(k));
  return i < 0 ? null : i;
}
