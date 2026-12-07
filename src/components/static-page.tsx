type Props={title:string;description:string};
export function StaticPage({title,description}:Props){return <section className="page container"><p className="eyebrow">Amarendra Pattnaik · Portfolio</p><h1>{title}</h1><p className="lead">{description}</p></section>}
