import { useParams } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

import { useArticle } from "@/hooks/articles";
import ArticleForm from "./forms/ArticleForm";

const UpdateArticle = () => {
  const { id } = useParams();
  const { data: article, isLoading } = useArticle(Number(id));

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Update Article</h2>

      <Card>
        <CardContent>
          {article ? (
            <ArticleForm key={article.id} article={article} />
          ) : (
            <div className="flex h-40 items-center justify-center text-muted-foreground">
              {isLoading ? <Spinner /> : "Article could not be loaded."}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UpdateArticle;
