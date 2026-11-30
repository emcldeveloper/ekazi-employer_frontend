import { BellOff, CircleUser, Loader, Trash2 } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  useDeleteNotification,
  useNotifications,
  useReadAllNotifications,
  useReadNotification,
} from "@/hooks/notifications";
import { formatDate } from "@/utils/helpers";
import { Badge } from "@/components/ui/badge";

const NotificationsPage = () => {
  const { data: notificationsData, isLoading } = useNotifications({});
  const notifications = notificationsData?.data ?? [];

  const { mutate: readAll, isPending: isReadingAll } =
    useReadAllNotifications();

  const { mutate: readOne } = useReadNotification();

  const { mutate: deleteNotification, isPending: isDeleting } =
    useDeleteNotification();

  const handleReadAll = () => {
    readAll();
  };

  const handleRead = (id: number) => {
    readOne(id);
  };

  const handleDelete = (id: number) => {
    deleteNotification(id);
  };

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
        </div>

        {notifications.length > 0 && (
          <Button
            size="sm"
            variant="secondary"
            disabled={isReadingAll}
            onClick={handleReadAll}
          >
            Mark all as read
          </Button>
        )}
      </header>

      {/* Empty */}
      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <div className="flex flex-col items-center">
            <Loader className="animate-spin" />
            <p>Loading...</p>
          </div>
        </div>
      ) : notifications.length === 0 ? (
        <Card className="mt-4 h-full">
          <CardContent>
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                <BellOff className="size-8" aria-hidden="true" />
              </span>

              <h2 className="text-xl tracking-tight font-bold">
                No notifications
              </h2>

              <p className="max-w-md text-sm text-muted-foreground">
                Notifications will appear here.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-6">
          {notifications.map((notification: any) => (
            <Card size="sm">
              <CardContent>
                <div
                  onClick={() => handleRead(notification.id)}
                  className={`flex items-start gap-3 border-b border-border/60 py-5 last:border-b-0 sm:gap-4 hover:cursor-pointer`}
                >
                  <div
                    className="flex size-11 shrink-0 items-center
          justify-center rounded-xl"
                  >
                    <CircleUser className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1 flex justify-between gap-2">
                    <div>
                      <p className="text-sm leading-relaxed">
                        {notification.message}
                      </p>

                      <time
                        dateTime={notification.created_at}
                        className="text-xs text-muted-foreground"
                      >
                        {formatDate(notification.created_at)}
                      </time>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      {!notification.readed ? (
                        <Badge>Unread</Badge>
                      ) : (
                        <div>
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={isDeleting}
                            onClick={() => handleDelete(notification.id)}
                          >
                            <Trash2 />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
