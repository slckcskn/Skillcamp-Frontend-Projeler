import assert from 'node:assert/strict'
import test from 'node:test'
import { formatMeta, normalizeBook } from './normalize.js'

test('tam volume verisini sade kitap nesnesine çevirir', () => {
  const book = normalizeBook({
    id: 'zyTCAlFPjgYC',
    volumeInfo: {
      title: 'Kürk Mantolu Madonna',
      authors: ['Sabahattin Ali'],
      description: 'Bir roman.',
      publisher: 'Yapı Kredi Yayınları',
      publishedDate: '1943-05-18',
      pageCount: 160,
      language: 'tr',
      categories: ['Fiction'],
      imageLinks: { thumbnail: 'http://books.google.com/books/content?id=abc' },
      industryIdentifiers: [
        { type: 'ISBN_10', identifier: '9750806606' },
        { type: 'ISBN_13', identifier: '9789750806605' },
      ],
    },
  })

  assert.equal(book.id, 'zyTCAlFPjgYC')
  assert.equal(book.title, 'Kürk Mantolu Madonna')
  assert.deepEqual(book.authors, ['Sabahattin Ali'])
  assert.equal(book.pageCount, 160)
  assert.equal(book.cover, 'https://books.google.com/books/content?id=abc')
  assert.equal(book.isbn, '9789750806605')
  assert.equal(formatMeta(book), '1943 · 160 s.')
})

test('eksik alanlarda güvenli varsayılanlar kullanır', () => {
  const book = normalizeBook({ id: 'x1' })

  assert.equal(book.title, 'İsimsiz Eser')
  assert.deepEqual(book.authors, [])
  assert.equal(book.pageCount, null)
  assert.equal(book.cover, '')
  assert.equal(book.isbn, '')
  assert.equal(formatMeta(book), '— · —')
})

test('smallThumbnail ve ISBN_10 yedeğine düşer, https adresini bozmaz', () => {
  const book = normalizeBook({
    id: 'x2',
    volumeInfo: {
      title: 'Kuyucaklı Yusuf',
      imageLinks: { smallThumbnail: 'https://example.com/k.jpg' },
      industryIdentifiers: [{ type: 'ISBN_10', identifier: '9750806606' }],
      authors: [],
    },
  })

  assert.equal(book.cover, 'https://example.com/k.jpg')
  assert.equal(book.isbn, '9750806606')
  assert.deepEqual(book.authors, [])
})
