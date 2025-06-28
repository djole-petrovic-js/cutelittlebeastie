/**
 * Next.js Core.
 */
import type { Metadata } from "next"
import { ArrowRight, Code, Mail, Sparkles } from "lucide-react"
/**
 * Environment.
 */
import { CONTACT_US_EMAIL, SITE_BASE_URL } from "@/lib/constants/environment"
/**
 * Components.
 */
import Heading1 from "@/lib/components/typography/Heading1"
import Heading2 from "@/lib/components/typography/Heading2"
import Paragraph from "@/lib/components/typography/Paragraph"
import { Badge } from "@/lib/components/shadcn/ui/badge"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/lib/components/shadcn/ui/card"
/**
 * Page metadata.
 */
export const metadata: Metadata = {
  title: "Services | Cute little beastie",
  description: "Consulting on web development and AI content creation",
  keywords: "cute little beastie, services, web development, AI content, consulting",
  alternates: {
    canonical: `${SITE_BASE_URL}/services`,
  },
}
/**
 * Services Page.
 */
export default function Services() {
  return (
    <main className="bg-theme-gradient-blue-darker">
      <div className="container mx-auto space-y-5 px-4 py-4">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-5 text-center">
            <Badge variant="secondary" className="mb-4">
              Professional Services
            </Badge>

            <Heading1>Ever wondered how to build a site like this?</Heading1>

            <Paragraph>
              From AI-powered content to making and hosting your own site — here&apos;s how
              it&apos;s done.
            </Paragraph>

            <Paragraph>
              Whether you&apos;re curious about how this site was made, want to build your own, or
              explore the AI tools behind it — you&apos;re in the right place. We break it all down,
              step by step, and offer consulting if you want to do it yourself.
            </Paragraph>
          </div>
        </section>

        {/* Services Section */}
        <section>
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Programming Service */}
              <Card className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader className="pb-4">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <Code className="h-6 w-6" />
                  </div>

                  <CardTitle className="text-2xl">How to Program a Site Like This?</CardTitle>

                  <CardDescription className="text-base">
                    Consulting on the complete process of building modern, responsive websites from
                    scratch
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="mb-6 space-y-3">
                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />

                      <Paragraph>Modern web development technologies</Paragraph>
                    </li>

                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />

                      <Paragraph>How to self host or deploy your site</Paragraph>
                    </li>

                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />

                      <Paragraph>Best practices on Search Engine Optimization (SEO)</Paragraph>
                    </li>

                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />

                      <Paragraph>3rd party integrations and APIs</Paragraph>
                    </li>
                  </ul>

                  <Badge variant="outline" className="border-blue-200 text-blue-600">
                    Web Development
                  </Badge>
                </CardContent>
              </Card>

              {/* AI Content Service */}
              <Card className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader className="pb-4">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                    <Sparkles className="h-6 w-6" />
                  </div>

                  <CardTitle className="text-2xl">How to Use AI to Generate Content?</CardTitle>

                  <CardDescription className="text-base">
                    Consulting on the art of AI-powered content creation and starting making your
                    own content
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="mb-6 space-y-3">
                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />

                      <Paragraph>AI tools for video and images</Paragraph>
                    </li>

                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />

                      <Paragraph>Expectations and cost estimations</Paragraph>
                    </li>

                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />

                      <Paragraph>Composing and bringing to life</Paragraph>
                    </li>

                    <li className="flex items-start">
                      <ArrowRight className="mt-1 mr-2 h-4 w-4 flex-shrink-0" />
                      <Paragraph>Content delivery and hosting</Paragraph>
                    </li>
                  </ul>

                  <Badge variant="outline" className="border-purple-200 text-purple-600">
                    AI & Content
                  </Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-5">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800">
                <Mail className="h-8 w-8 text-slate-300" />
              </div>
            </div>

            <div className="space-y-5">
              <Heading2>Ready to Get Started?</Heading2>

              <Paragraph>
                Contact us today to discuss your project and see how we can help you achieve your
                goals
              </Paragraph>
            </div>

            <div className="my-5 inline-block space-y-5 rounded-lg bg-slate-800 p-6">
              <Paragraph>Get in touch via email:</Paragraph>

              <div>
                <span
                  className="cursor-pointer text-2xl font-semibold text-white transition-colors select-all hover:text-slate-300"
                  tabIndex={0}
                  title="Click to copy"
                >
                  {CONTACT_US_EMAIL}
                </span>
              </div>

              <Paragraph>(Select and copy the email address above)</Paragraph>
            </div>

            <Paragraph>We will get back to you as soon as possible.</Paragraph>
          </div>
        </section>
      </div>
    </main>
  )
}
