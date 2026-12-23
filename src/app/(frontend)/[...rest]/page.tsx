import { notFound } from 'next/navigation'
/** 存在しないURLを、サイト共通デザインの404ページに渡す */
export default function Rest() { notFound() }
