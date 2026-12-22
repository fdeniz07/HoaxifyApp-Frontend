import http from '@/lib/http'

const loadUsers = (page = 0) => { //sayfaya deger verilmemisse 0. sayfadan basla
    return http.get("/api/v1/users", {
        params: {
            page,
            size: 5,
        },
    });
};

export default loadUsers;