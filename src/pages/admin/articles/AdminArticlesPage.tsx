import { useState } from "react";
import {
  CircleCheck,
  FilePenLine,
  Newspaper,
  PencilLine,
  PlusIcon,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

import { DataPagination } from "@/components/data-pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useArticles } from "@/hooks/articles";
import { useDebounce } from "@/hooks/useDebounce";
import { getErrorMessage } from "@/utils/axios-helpers";
import { capitalizeText, formatDate, formatNumber } from "@/utils/helpers";
import DeleteArticle from "./components/DeleteArticle";

const AdminArticlesPage = () => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading, error } = useArticles({
    page,
    limit: perPage,
    search: debouncedSearch,
    status: status === "all" ? "" : status,
  });

  // The API has no statistics, so read the totals from single-row lists
  const { data: all } = useArticles({ limit: 1, status: "" });
  const { data: published } = useArticles({ limit: 1, status: "published" });
  const { data: drafts } = useArticles({ limit: 1, status: "draft" });

  const articles = data?.data ?? [];

  const stats = [
    {
      title: "All",
      value: all?.pagination.total,
      icon: Newspaper,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Published",
      value: published?.pagination.total,
      icon: CircleCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Drafts",
      value: drafts?.pagination.total,
      icon: FilePenLine,
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  const handleDeleted = () => {
    // Step back when the last row of a page is removed
    if (articles.length === 1 && page > 1) setPage(page - 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-2xl font-bold">Articles</h2>

        <Button asChild>
          <Link to="/admin/articles/create">
            <PlusIcon /> Add Article
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm text-muted-foreground">
                    {stat.title}
                  </h3>
                  <p className="mt-1 text-3xl font-bold">{stat.value ?? "-"}</p>
                </div>

                <div className={`hidden rounded-lg p-3 sm:block ${stat.color}`}>
                  <stat.icon size={16} aria-hidden="true" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
              <div className="w-full max-w-md">
                <InputGroup>
                  <InputGroupInput
                    placeholder="Search articles..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                  />
                  <InputGroupAddon>
                    <Search />
                  </InputGroupAddon>
                </InputGroup>
              </div>

              <Select
                value={status}
                onValueChange={(value) => {
                  setStatus(value);
                  setPage(1);
                }}
              >
                <SelectTrigger aria-label="Filter by status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Article</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Published</TableHead>
                  <TableHead>
                    <div className="text-right">Actions</div>
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {articles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <div className="flex h-32 items-center justify-center text-muted-foreground">
                        {isLoading ? (
                          <Spinner />
                        ) : error ? (
                          getErrorMessage(error)
                        ) : (
                          "No articles found."
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  articles.map((article) => (
                    <TableRow key={article.id}>
                      <TableCell>
                        <p
                          className="max-w-md truncate font-medium"
                          title={article.title}
                        >
                          {article.title}
                        </p>
                      </TableCell>
                      <TableCell>
                        {formatNumber(Number(article.views))}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            article.status === "published"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {capitalizeText(article.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {formatDate(article.published_at) || "-"}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <Button size="sm" variant="secondary" asChild>
                            <Link
                              to={`/admin/articles/${article.id}/edit`}
                              aria-label={`Edit ${article.title}`}
                            >
                              <PencilLine />
                            </Link>
                          </Button>
                          <DeleteArticle
                            article={article}
                            onDeleted={handleDeleted}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {data && articles.length > 0 && (
              <DataPagination
                page={data.pagination.page}
                perPage={data.pagination.per_page}
                totalPages={data.pagination.total_pages}
                onPageChange={setPage}
                onPerPageChange={setPerPage}
              />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminArticlesPage;
