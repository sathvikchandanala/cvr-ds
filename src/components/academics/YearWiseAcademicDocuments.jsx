import { motion } from "framer-motion";
import { CalendarDays, FileText, Eye, AlertCircle, ArrowUp } from "lucide-react";
import Nav from "../../pages/Nav";
import Footer from "../../pages/Footer";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Separator } from "../ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

const getPdfUrl = (file) =>
  `${import.meta.env.BASE_URL}pdfs/${encodeURIComponent(file).replace(/%2F/g, "/")}`;

export default function YearWiseAcademicDocuments({
  title,
  description,
  years = [],
  documentType = "Documents",
}) {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-gray-50 px-4 py-20 md:px-16">
        <section className="mx-auto mb-12 max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            {description}
          </motion.p>
        </section>

        <section className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2 lg:grid-cols-3">
          {years.map((year, index) => (
            <motion.div
              key={year.id || year.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <Card className="h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader className="items-center text-center">
                  <CalendarDays className="mb-2 h-9 w-9 text-blue-700" />
                  <h2 className="text-2xl font-bold text-blue-800">{year.title}</h2>
                  {year.subtitle && (
                    <p className="text-sm text-gray-500">{year.subtitle}</p>
                  )}
                </CardHeader>
                <Separator />
                <CardContent className="space-y-3 pt-5">
                  {year.documents?.length ? (
                    year.documents.map((doc) => (
                      <Dialog key={doc.file}>
                        <DialogTrigger asChild>
                          <button
                            type="button"
                            className="flex w-full items-center justify-between gap-3 rounded-lg border bg-white p-3 text-left transition hover:border-blue-400 hover:bg-blue-50"
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <FileText className="h-5 w-5 shrink-0 text-red-600" />
                              <span className="min-w-0">
                                <span className="block font-medium text-gray-800">
                                  {doc.title}
                                </span>
                                {doc.subtitle && (
                                  <span className="block text-xs text-gray-500">
                                    {doc.subtitle}
                                  </span>
                                )}
                              </span>
                            </span>
                            <Eye className="h-5 w-5 shrink-0 text-blue-700" />
                          </button>
                        </DialogTrigger>
                        <DialogContent className="h-[90vh] max-w-5xl">
                          <DialogHeader>
                            <DialogTitle>
                              {doc.title} – {year.title}
                            </DialogTitle>
                          </DialogHeader>
                          <iframe
                            title={`${doc.title} PDF preview`}
                            src={`${getPdfUrl(doc.file)}#toolbar=0&navpanes=0`}
                            className="h-full min-h-0 w-full rounded-md border"
                          />
                          <p className="text-xs text-gray-500">
                            PDF preview. Browser-level saving or printing may still
                            be available depending on the browser.
                          </p>
                        </DialogContent>
                      </Dialog>
                    ))
                  ) : (
                    <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                      <p>
                        No {documentType.toLowerCase()} PDF has been uploaded for
                        this year yet.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 rounded-full bg-blue-700 p-3 text-white shadow-lg transition hover:bg-blue-800"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </main>
      <Footer />
    </>
  );
}

