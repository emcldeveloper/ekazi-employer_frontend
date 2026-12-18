import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

import { getErrorMessage } from "@/utils/axios-helpers";
import { useCreateStaff, useUpdateStaff } from "@/hooks/staff";
import type { ClientStaff, StaffPayload } from "@/@types/staff";
import type { Permission as GuardedPermission } from "@/@types/universals/permissions";
import { usePermissions } from "@/hooks/universals/permissions";

// Permissions under the "web" guard belong to the legacy system.
const LEGACY_GUARD_NAME = "web";

const formatLabel = (value: string) => {
  const text = value.replace(/[-_]/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

type UserFormProps = {
  staff?: ClientStaff;
  onLoadingChange?: (loading: boolean) => void;
};

const StaffForm = ({ staff, onLoadingChange }: UserFormProps) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<StaffPayload>({
    defaultValues: {
      user_permissions: [],
    },
  });

  const { mutate: createUser, isPending: isCreating } = useCreateStaff();

  const { mutate: updateUser, isPending: isUpdating } = useUpdateStaff();

  const isPending = isCreating || isUpdating;

  useEffect(() => {
    onLoadingChange?.(isPending);
  }, [isPending, onLoadingChange]);

  const { data: permissionsData } = usePermissions({});

  const permissionGroups = useMemo(() => {
    const permissions: GuardedPermission[] = permissionsData?.data ?? [];
    const groups = new Map<string, GuardedPermission[]>();

    permissions
      .filter((permission) => permission.guardName !== LEGACY_GUARD_NAME)
      .forEach((permission) => {
        const guard = permission.guardName || "other";
        groups.set(guard, [...(groups.get(guard) ?? []), permission]);
      });

    return Array.from(groups, ([guardName, items]) => ({
      guardName,
      permissions: items,
    }));
  }, [permissionsData]);

  const selectedPermissions = watch("user_permissions") ?? [];

  const isSelected = (permission: GuardedPermission) =>
    selectedPermissions.some(
      (selected) => selected.permission_id === Number(permission.id),
    );

  const updatePermissions = (
    permissionsToUpdate: GuardedPermission[],
    checked: boolean,
  ) => {
    const ids = permissionsToUpdate.map((permission) => Number(permission.id));
    const currentPermissions = getValues("user_permissions") ?? [];
    const remaining = currentPermissions.filter(
      (item) => !ids.includes(item.permission_id),
    );

    setValue(
      "user_permissions",
      checked
        ? [
            ...currentPermissions,
            ...ids
              .filter(
                (id) =>
                  !currentPermissions.some((item) => item.permission_id === id),
              )
              .map((id) => ({ permission_id: id, type: "allow" as const })),
          ]
        : remaining,
      {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      },
    );
  };

  useEffect(() => {
    if (staff) {
      reset({
        client_staff_position_id: 1,
        first_name: staff.first_name,
        middle_name: staff.middle_name,
        last_name: staff.last_name,
        phone_number: staff.phone_number,
        email: staff.user?.email,
        username: staff.user?.username,
        user_permissions:
          staff.user?.userPermissions?.map((permission) => ({
            permission_id: Number(permission.permission_id),
            type: permission.type,
          })) ?? [],
      });
    }
  }, [staff, reset]);

  const onSubmit = (data: StaffPayload) => {
    const payload = {
      client_staff_position_id: 1,
      prefix_id: 1,
      first_name: data.first_name,
      middle_name: data.middle_name,
      last_name: data.last_name,
      phone_number: data.phone_number,
      email: data.email,
      username: data.username,
      user_permissions: data.user_permissions,
      ...(data.password ? { password: data.password } : {}),
    };

    if (staff) {
      updateUser(
        {
          id: staff.id,
          payload,
        },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Staff updated");
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createUser(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Staff created");
          reset();
        },
        onError: (err) => {
          toast.error(getErrorMessage(err));
        },
      });
    }
  };

  return (
    <form id="staff-form" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup className="mb-4 grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel>First Name</FieldLabel>
          <Input
            {...register("first_name", {
              required: "Username is required",
            })}
          />
          {errors.first_name && (
            <FieldError>{errors.first_name.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Middle Name</FieldLabel>
          <Input {...register("middle_name")} />
        </Field>

        <Field>
          <FieldLabel>Last Name</FieldLabel>
          <Input
            {...register("last_name", {
              required: "Username is required",
            })}
          />
          {errors.last_name && (
            <FieldError>{errors.last_name.message}</FieldError>
          )}
        </Field>
      </FieldGroup>

      <FieldGroup className="mb-4 grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input
            {...register("username", {
              required: "Username is required",
            })}
          />
          {errors.username && (
            <FieldError>{errors.username.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Phone</FieldLabel>
          <Input
            {...register("phone_number", {
              required: "Phone is required",
            })}
          />
          {errors.phone_number && (
            <FieldError>{errors.phone_number.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input
            type="email"
            {...register("email", {
              required: "Email is required",
            })}
          />
          {errors.email && <FieldError>{errors.email.message}</FieldError>}
        </Field>

        <Field>
          <FieldLabel>Password</FieldLabel>
          <Input
            defaultValue="qwerty"
            type="password"
            {...register("password", {
              required: staff ? false : "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && (
            <FieldError>{errors.password.message}</FieldError>
          )}
        </Field>
      </FieldGroup>

      <FieldSet>
        <FieldLegend>Permissions</FieldLegend>

        <div className="flex flex-col gap-4">
          {permissionGroups.map((group) => {
            const groupId = `permission-group-${group.guardName}`;
            const allSelected = group.permissions.every(isSelected);

            return (
              <section
                key={group.guardName}
                className="rounded-md border border-border p-3"
              >
                <Field orientation="horizontal">
                  <Checkbox
                    id={groupId}
                    checked={allSelected}
                    onCheckedChange={(checked) =>
                      updatePermissions(group.permissions, checked === true)
                    }
                  />
                  <FieldLabel htmlFor={groupId}>
                    {formatLabel(group.guardName)}
                  </FieldLabel>
                </Field>

                <div className="mt-3 grid grid-cols-2 gap-3 pl-6">
                  {group.permissions.map((permission) => {
                    const permissionId = `permission-${permission.id}`;

                    return (
                      <Field key={permission.id} orientation="horizontal">
                        <Checkbox
                          id={permissionId}
                          checked={isSelected(permission)}
                          onCheckedChange={(checked) =>
                            updatePermissions([permission], checked === true)
                          }
                        />
                        <FieldLabel htmlFor={permissionId}>
                          {formatLabel(permission.name.replace(/^emp-/, ""))}
                        </FieldLabel>
                      </Field>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </FieldSet>
    </form>
  );
};

export default StaffForm;
