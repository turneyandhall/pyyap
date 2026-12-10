import { useLoaderData } from "react-router"
import type { MetaFunction } from "react-router";
import { siteMeta } from "~/lib/meta";
import { getClient } from "~/lib/sanity/getClient";
import { config } from "~/lib/sanity/config"
import { createImageUrlBuilder } from '@sanity/image-url'
import { PortableText } from '@portabletext/react'
import Container from "~/components/container";
import TextContainer from "~/components/textContainer";
import { Box, Heading, Image, Link, ListItem, Text, UnorderedList } from '@chakra-ui/react'


export const meta: MetaFunction = () => siteMeta(
  "Welcome to the pinch yourself, you're a planner website",
)

export async function loader() {
	const page = await getClient().fetch(
		`*[_type == "about"]{ body, title }`
	)

	return page
}

const builder = createImageUrlBuilder(config)

function urlFor(source: any) {
  return builder.image(source)
}

const SampleImageComponent = ({value}: any) => {
  return (
    <Image loading="lazy" src={urlFor(value).width(1500).url()} w="100%" h="100%" align="0 30%" objectFit='cover' alt='page image header' />
  )
}

const Acast = ({value}: any) => {
  return (
    <Box className="acast-embed" overflow="hidden">
      <iframe
        src={value.url}
        frameBorder="0" 
        width="100%" 
        height="110px"
      />
  </Box>
  )
}

const bodyComponents = {
  block: {
      normal: ({children}: any) => <Text>{children}</Text>,
      h1: ({children}: any) => <Heading as='h1' color="white" size='2xl'>{children}</Heading>,
      h2: ({children}: any) => <Heading as='h2' color="white" lineHeight="1.4">{children}</Heading>,
      h3: ({children}: any) => <Heading as='h3'color="white" >{children}</Heading>,
      h4: ({children}: any) => <Heading as='h4' color="white" mt="16">{children}</Heading>,
      p: ({children}: any) => <Text>{children}</Text>,
  },
  list: {
      bullet: ({children}: any) => <UnorderedList>{children}</UnorderedList>,
  },
  listItem: {
      bullet: ({children}: any) => <ListItem>{children}</ListItem>,
  },
  marks: {
      link: ({value, children}: any) => {
        const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
        return (
          <Link color="pyyap.500" href={value?.href} target={target}>
            {children}
          </Link>
        )
      },
    },
    types: {
      image: SampleImageComponent,
      acast: Acast
    },
}

export default function About() {
  let page = useLoaderData()
  let { body, title } = page[0]
  return (
    <>
      <Container>
        <Heading as="h1" fontFamily="DM Serif Display, serif" lineHeight="1.4" fontWeight="400">{title}</Heading>
      </Container>
      <TextContainer>
        <PortableText value={body} components={bodyComponents} />
      </TextContainer>
    </>
  )
}