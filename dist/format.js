export function iso(value) {
    if (value === null || value === undefined)
        return null;
    if (value instanceof Date)
        return value.toISOString();
    return new Date(value).toISOString();
}
export function serializeUser(user) {
    if (!user)
        return null;
    return {
        id: user.id,
        username: user.username,
        globalName: user.globalName ?? null,
        displayName: user.displayName ?? null,
        bot: user.bot ?? false,
        createdAt: iso(user.createdAt),
    };
}
export function serializeMember(member) {
    return {
        id: member.id,
        user: serializeUser(member.user),
        nickname: member.nickname ?? null,
        joinedAt: iso(member.joinedAt),
        communicationDisabledUntil: iso(member.communicationDisabledUntil),
        roles: member.roles.cache.map((role) => ({ id: role.id, name: role.name, color: role.hexColor })),
        permissions: member.permissions.toArray(),
    };
}
export function serializeChannel(channel) {
    return {
        id: channel.id,
        type: String(channel.type),
        name: channel.name ?? null,
        guildId: channel.guildId ?? null,
        topic: channel.topic ?? null,
        parentId: channel.parentId ?? null,
        position: channel.position ?? null,
        nsfw: channel.nsfw ?? false,
        slowmode: channel.rateLimitPerUser ?? null,
        recipient: serializeUser(channel.recipient ?? null),
    };
}
export function serializeGuild(guild) {
    return {
        id: guild.id,
        name: guild.name,
        ownerId: guild.ownerId,
        memberCount: guild.memberCount,
        description: guild.description ?? null,
        createdAt: iso(guild.createdAt),
        channels: guild.channels.cache.size,
        roles: guild.roles.cache.size,
        emojis: guild.emojis.cache.size,
        preferredLocale: guild.preferredLocale,
    };
}
export function serializeRole(role) {
    return {
        id: role.id,
        name: role.name,
        color: role.hexColor,
        position: role.position,
        hoist: role.hoist,
        mentionable: role.mentionable,
        managed: role.managed,
        permissions: role.permissions.toArray(),
    };
}
export function serializeOverwrite(overwrite) {
    return {
        id: overwrite.id,
        type: String(overwrite.type),
        allow: overwrite.allow.toArray(),
        deny: overwrite.deny.toArray(),
    };
}
export function serializeMessage(message) {
    const reference = message.reference;
    return {
        id: message.id,
        channelId: message.channelId,
        guildId: message.guildId ?? null,
        author: serializeUser(message.author),
        content: message.content,
        createdAt: iso(message.createdAt),
        editedAt: iso(message.editedAt),
        pinned: message.pinned ?? false,
        tts: message.tts,
        type: String(message.type),
        replyTo: reference?.messageId ?? null,
        attachments: message.attachments.map((attachment) => ({
            id: attachment.id,
            name: attachment.name,
            url: attachment.url,
            size: attachment.size,
            contentType: attachment.contentType,
        })),
        embeds: message.embeds.map((embed) => ({
            title: embed.title ?? null,
            description: embed.description ?? null,
            url: embed.url ?? null,
        })),
        reactions: message.reactions.cache.map((reaction) => ({
            emoji: reaction.emoji.toString(),
            count: reaction.count,
            me: reaction.me,
        })),
    };
}
export function serializeInvite(invite) {
    const inviter = invite.inviter;
    return {
        code: invite.code,
        url: invite.url,
        channelId: invite.channelId ?? invite.channel?.id ?? null,
        guildId: invite.guild?.id ?? null,
        inviter: serializeUser(inviter ?? null),
        uses: invite.uses,
        maxUses: invite.maxUses,
        maxAge: invite.maxAge,
        temporary: invite.temporary,
        expiresAt: iso(invite.expiresAt),
        createdAt: iso(invite.createdAt),
    };
}
export function serializeThread(thread) {
    return {
        id: thread.id,
        name: thread.name,
        parentId: thread.parentId ?? null,
        ownerId: thread.ownerId ?? null,
        archived: thread.archived ?? false,
        locked: thread.locked ?? false,
        memberCount: thread.memberCount ?? null,
        messageCount: thread.messageCount ?? null,
        createdAt: iso(thread.createdAt),
        archivedAt: iso(thread.archivedAt),
        autoArchiveDuration: thread.autoArchiveDuration ?? null,
    };
}
export function serializeAuditEntry(entry) {
    const executor = entry.executor;
    return {
        id: entry.id,
        action: String(entry.action),
        actionType: String(entry.actionType),
        targetId: entry.targetId,
        executor: serializeUser(executor ?? null),
        reason: entry.reason,
        createdAt: iso(entry.createdAt),
        changes: entry.changes.map((change) => ({
            key: change.key,
            old: change.old,
            new: change.new,
        })),
    };
}
export function auditActions(logs) {
    return Object.keys(logs);
}
export function serializeBan(ban) {
    return { user: serializeUser(ban.user), reason: ban.reason ?? null };
}
export function mapCollection(collection, fn) {
    return [...collection.values()].map(fn);
}
//# sourceMappingURL=format.js.map