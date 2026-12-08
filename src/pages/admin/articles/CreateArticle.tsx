import { Card, CardContent } from "@/components/ui/card";

import ArticleForm from "./forms/ArticleForm";

const CreateArticle = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Create Article</h2>

      <Card>
        <CardContent>
          <ArticleForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateArticle;
