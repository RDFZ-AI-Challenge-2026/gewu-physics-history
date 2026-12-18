import aristotleImg from '../../../legacy/assets/img/portraits/aristotle.jpg'
import galileoImg from '../../../legacy/assets/img/portraits/galileo.jpg'
import newtonImg from '../../../legacy/assets/img/portraits/newton.jpg'

export interface Person {
  id: string
  name: string
  life: string
  place: string
  img?: string
  /** 无图时给一句实话，不拿 AI 生成的脸顶上 */
  note?: string
  source?: string
}

export const PEOPLE: Person[] = [
  {
    id: 'aristotle',
    name: '亚里士多德',
    life: '前 384—前 322',
    place: '希腊',
    img: aristotleImg,
    source: 'Wikimedia Commons（公有领域雕塑/版画）',
  },
  {
    id: 'buridan',
    name: '让·布里丹',
    life: '约 1295—1361',
    place: '法国',
    note: '没有可靠的传世画像，此卡不补图。',
  },
  {
    id: 'galileo',
    name: '伽利略·伽利莱',
    life: '1564—1642',
    place: '比萨',
    img: galileoImg,
    source: 'Wikimedia Commons（公有领域肖像）',
  },
  {
    id: 'descartes',
    name: '勒内·笛卡儿',
    life: '1596—1650',
    place: '法国',
    note: '⚠ 占位：正式画像应取 Wikimedia Commons 上 Frans Hals 的笛卡儿肖像（公有领域），本次网络未取到，先空着。',
  },
  {
    id: 'newton',
    name: '艾萨克·牛顿',
    life: '1642—1727',
    place: '英国',
    img: newtonImg,
    source: 'Wikimedia Commons（公有领域肖像）',
  },
]

export function PersonCard({ id }: { id: string }) {
  const p = PEOPLE.find((x) => x.id === id)
  if (!p) return null
  return (
    <figure className="person">
      {p.img ? (
        <img src={p.img} alt={p.name} loading="lazy" />
      ) : (
        <div className="person-empty">{p.note}</div>
      )}
      <figcaption>
        <b>{p.name}</b>
        <span>{p.life} · {p.place}</span>
      </figcaption>
    </figure>
  )
}

export function PersonIndex() {
  return (
    <div className="person-index">
      {PEOPLE.map((p) => (
        <div className="person-index-row" key={p.id}>
          <b>{p.name}</b>
          <span>{p.life} · {p.place}</span>
          <i>{p.source || p.note}</i>
        </div>
      ))}
    </div>
  )
}
