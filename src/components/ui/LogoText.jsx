import { Fragment } from 'react'
import { splitWords } from '../../lib/textParts'
import LogoWord from './LogoWord'

/** Text with logos set into the sentence. @param {{ text: import('../../data/logos').TextPart[] }} props */
export default function LogoText({ text }) {
  return splitWords(text).map((part, index) => (
    <Fragment key={`${part.word}-${index}`}>
      {index > 0 && ' '}
      <LogoWord {...part} />
    </Fragment>
  ))
}
